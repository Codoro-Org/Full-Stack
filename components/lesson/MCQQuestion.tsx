import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Check, X } from 'lucide-react';
import { tr } from '@/lib/tr';

interface Option {
    id: string;
    text: string;
}

interface MCQQuestionProps {
    options: Option[];
    selectedOption: string | null;
    onSelect: (optionId: string) => void;
    isSubmitted: boolean;
    correctOption?: string; // Only needed if we want to show correct answer on mismatch
}

export function MCQQuestion({
    options,
    selectedOption,
    onSelect,
    isSubmitted,
    correctOption
}: MCQQuestionProps) {
    return (
        <div className="grid gap-3">
            {options.map((option) => {
                const isSelected = selectedOption === option.id;
                const isCorrect = option.id === correctOption;

                let variant = "outline";
                let className = "justify-start text-left h-auto py-4 px-6 text-lg border-2 hover:bg-gray-50 dark:hover:bg-gray-800";

                if (isSelected && !isSubmitted) {
                    className += " border-indigo-500 bg-indigo-50 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300";
                } else if (isSubmitted) {
                    if (isSelected && isCorrect) {
                        className += " border-green-500 bg-green-50 text-green-700 dark:bg-green-900/30 dark:text-green-300"; // Correct selected
                    } else if (isSelected && !isCorrect) {
                        className += " border-red-500 bg-red-50 text-red-700 dark:bg-red-900/30 dark:text-red-300"; // Incorrect selected
                    } else if (isCorrect) {
                        // Show correct answer if user got it wrong
                        className += " border-green-500 bg-green-50 text-green-700 dark:bg-green-900/30 dark:text-green-300 opacity-80";
                    } else {
                        className += " opacity-50"; // Dim others
                    }
                }

                return (
                    <Button
                        key={option.id}
                        variant="ghost"
                        className={cn(className)}
                        onClick={() => !isSubmitted && onSelect(option.id)}
                        disabled={isSubmitted}
                    >
                        <div className="flex items-center w-full">
                            <div className={cn(
                                "w-6 h-6 rounded-md border-2 mr-4 flex items-center justify-center text-xs",
                                isSelected ? "border-current bg-current text-white" : "border-gray-300 dark:border-gray-600"
                            )}>
                                {isSelected && !isSubmitted && <span className="w-2 h-2 rounded-full bg-white" />}
                                {isSubmitted && isSelected && isCorrect && <Check size={14} />}
                                {isSubmitted && isSelected && !isCorrect && <X size={14} />}
                            </div>
                            {option.text}
                        </div>
                    </Button>
                );
            })}
        </div>
    );
}
