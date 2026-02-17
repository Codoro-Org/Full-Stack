'use client';

import React, { useState, useEffect } from 'react';
import {
    DndContext,
    closestCenter,
    KeyboardSensor,
    PointerSensor,
    useSensor,
    useSensors,
    DragOverlay,
    defaultDropAnimationSideEffects,
    DragStartEvent,
    DragEndEvent,
} from '@dnd-kit/core';
import {
    arrayMove,
    SortableContext,
    sortableKeyboardCoordinates,
    verticalListSortingStrategy,
    useSortable,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CheckCircle2, XCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

interface DragItem {
    id: string;
    content: string;
}

interface DragDropQuestionProps {
    question: {
        id: string;
        content: string; // JSON string
    };
    onAnswer: (answer: any) => void;
    showResult?: boolean;
    isCorrect?: boolean;
}

interface QuestionContent {
    question: string;
    items: DragItem[]; // The items to be dragged
    slots: string[]; // key for slots, e.g., ["Slot 1", "Slot 2"]
    // correctMapping: { [slotId: string]: string }; // Correct item ID for each slot
}

// Draggable Item Component
function SortableItem({ id, content, disabled }: { id: string; content: string; disabled?: boolean }) {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging,
    } = useSortable({ id });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.5 : 1,
    };

    return (
        <div
            ref={setNodeRef}
            style={style}
            {...attributes}
            {...listeners}
            className={cn(
                "p-4 bg-white dark:bg-gray-800 border-2 border-indigo-200 dark:border-indigo-900 rounded-lg cursor-grab active:cursor-grabbing shadow-sm hover:shadow-md transition-all",
                disabled && "cursor-default opacity-80"
            )}
        >
            <p className="font-medium text-gray-800 dark:text-gray-200">{content}</p>
        </div>
    );
}

// Droppable Slot Component (simplified as it just holds an item or is empty)
function Slot({ id, label, item, isOver }: { id: string; label: string; item?: DragItem; isOver?: boolean }) {
    return (
        <div className={cn(
            "p-4 rounded-xl border-2 border-dashed transition-colors min-h-[80px] flex flex-col justify-center items-center bg-gray-50 dark:bg-gray-900",
            isOver ? "border-indigo-500 bg-indigo-50 dark:bg-indigo-900/20" : "border-gray-300 dark:border-gray-700",
            item ? "border-solid border-indigo-500 dark:border-indigo-500" : ""
        )}>
            {item ? (
                <div className="w-full text-center p-2 bg-indigo-100 dark:bg-indigo-900 rounded-lg">
                    <span className="font-semibold text-indigo-700 dark:text-indigo-300">{item.content}</span>
                </div>
            ) : (
                <span className="text-gray-400 text-sm font-medium">{label}</span>
            )}
        </div>
    );
}


export function DragDropQuestion({ question, onAnswer, showResult, isCorrect }: DragDropQuestionProps) {
    const [content, setContent] = useState<QuestionContent | null>(null);
    const [items, setItems] = useState<DragItem[]>([]);
    const [placedItems, setPlacedItems] = useState<{ [slotId: string]: DragItem | null }>({});
    const [activeId, setActiveId] = useState<string | null>(null);

    const sensors = useSensors(
        useSensor(PointerSensor),
        useSensor(KeyboardSensor, {
            coordinateGetter: sortableKeyboardCoordinates,
        })
    );

    useEffect(() => {
        try {
            const parsed = JSON.parse(question.content);
            setContent(parsed);
            setItems(parsed.items.map((it: any) => ({ ...it }))); // Clone to avoid mutation issues

            // Initialize placed items structure
            const initialPlaced: any = {};
            parsed.slots.forEach((slot: string, idx: number) => {
                initialPlaced[`slot-${idx}`] = null;
            });
            setPlacedItems(initialPlaced);

        } catch (e) {
            console.error("Failed to parse drag drop question content", e);
        }
    }, [question.content]);

    // Handle drag end
    const handleDragEnd = (event: DragEndEvent) => {
        const { active, over } = event;
        setActiveId(null);

        if (!over) return; // Dropped outside

        const activeItem = items.find(i => i.id === active.id);
        const overId = over.id as string;

        if (activeItem) {
            // If dropping onto a slot
            if (overId.startsWith('slot-')) {
                setPlacedItems(prev => ({
                    ...prev,
                    [overId]: activeItem
                }));
                // Remove from available items
                setItems(items.filter(i => i.id !== active.id));
            }
            // If dropping back to list (optional feature, strictly speaking standard DnD sortable handles list reordering, 
            // but here we are moving between lists. For simplicity in this version, we just reset if you drag out of slot? 
            // Or we can implement a "remove" button on slot.
            // Let's implement click-to-remove on slot for simplicity in MVP.)
        }
    };

    // Helper to remove item from slot and return to list
    const returnToPool = (slotId: string) => {
        if (showResult) return;
        const item = placedItems[slotId];
        if (item) {
            setItems(prev => [...prev, item]);
            setPlacedItems(prev => ({ ...prev, [slotId]: null }));
        }
    }

    // Pass answer back to parent
    useEffect(() => {
        // Answer format: { "slot-0": "item-id-1", "slot-1": "item-id-2" }
        const answerAttempt = Object.entries(placedItems).reduce((acc: any, [key, val]) => {
            if (val) acc[key] = val.id;
            return acc;
        }, {});
        onAnswer(answerAttempt);
    }, [placedItems, onAnswer]);


    if (!content) return <div>Loading...</div>;

    return (
        <div className="space-y-8">
            <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-6">
                {content.question}
            </h3>

            <DndContext
                sensors={sensors}
                collisionDetection={closestCenter}
                onDragStart={(event) => setActiveId(event.active.id as string)}
                onDragEnd={handleDragEnd}
            >
                {/* Target Slots Area */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                    {content.slots.map((slotLabel, idx) => {
                        const slotId = `slot-${idx}`;
                        const itemInSlot = placedItems[slotId];

                        return (
                            <div key={slotId} onClick={() => returnToPool(slotId)} className={!showResult && itemInSlot ? "cursor-pointer hover:opacity-80" : ""}>
                                {/* Using droppable area approach requires usage of useDroppable available in DndContext core, 
                                    but since we need simple slotting, we can use simple conditional rendering or a proper droppable.
                                    For strict DndKit sortable lists, we need SortableContext. 
                                    Let's use a simpler approach: define Droppable areas.
                                */}
                                <DroppableSlot id={slotId} label={slotLabel} item={itemInSlot || undefined} />
                            </div>
                        )
                    })}
                </div>

                <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
                    <p className="text-sm text-gray-500 mb-4 dark:text-gray-400">Available Options (Drag to slots):</p>
                    <SortableContext items={items} strategy={verticalListSortingStrategy}>
                        <div className="flex flex-wrap gap-3">
                            {items.map(item => (
                                <SortableItem key={item.id} id={item.id} content={item.content} disabled={showResult} />
                            ))}
                        </div>
                    </SortableContext>
                </div>

                <DragOverlay>
                    {activeId ? (
                        // Identify what we are dragging. If it's from list:
                        items.find(i => i.id === activeId) ? (
                            <div className="p-4 bg-indigo-500 text-white rounded-lg shadow-xl font-medium">
                                {items.find(i => i.id === activeId)?.content}
                            </div>
                        ) : null
                    ) : null}
                </DragOverlay>

            </DndContext>

            {showResult && (
                <div className={cn(
                    "mt-6 p-4 rounded-lg flex items-center space-x-3",
                    isCorrect ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300"
                        : "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300"
                )}>
                    {isCorrect ? <CheckCircle2 size={24} /> : <XCircle size={24} />}
                    <span className="font-medium">
                        {isCorrect ? "Correct! Well done." : "Incorrect. Try again!"}
                    </span>
                </div>
            )}
        </div>
    );
}

// Helper component for dropping
import { useDroppable } from '@dnd-kit/core';

function DroppableSlot({ id, label, item }: { id: string, label: string, item?: DragItem }) {
    const { isOver, setNodeRef } = useDroppable({
        id: id,
        disabled: !!item, // Disable drop if occupied? Or allow replace? Let's disable for MVP simplicity.
    });

    return (
        <div ref={setNodeRef} className={cn(
            "p-4 rounded-xl border-2 border-dashed transition-all min-h-[80px] flex flex-col justify-center items-center bg-gray-50 dark:bg-gray-900",
            isOver ? "border-indigo-500 bg-indigo-50 dark:bg-indigo-900/20 scale-[1.02]" : "border-gray-300 dark:border-gray-700",
            item ? "border-solid border-indigo-500 dark:border-indigo-500 bg-white dark:bg-gray-800" : ""
        )}>
            {item ? (
                <div className="w-full text-center p-2 rounded-lg bg-indigo-100 dark:bg-indigo-900/50">
                    <span className="font-semibold text-indigo-700 dark:text-indigo-300">{item.content}</span>
                </div>
            ) : (
                <span className="text-gray-400 text-sm font-medium">{label}</span>
            )}
        </div>
    );
}
