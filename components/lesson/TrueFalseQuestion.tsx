import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { tr } from '@/lib/tr';

interface TrueFalseQuestionProps {
    selectedOption: string | null; // "true" or "false"
    onSelect: (option: string) => void;
    isSubmitted: boolean;
    correctAnswer?: string;
}

export function TrueFalseQuestion({
    selectedOption,
    onSelect,
    isSubmitted,
    correctAnswer
}: TrueFalseQuestionProps) {
    const options = [
        { id: 'true', text: tr.questions.true },
        { id: 'false', text: tr.questions.false }
    ];

    return (
        <div className="grid grid-cols-2 gap-4">
            {options.map((option) => {
                const isSelected = selectedOption === option.id;
                const isCorrect = option.id === correctAnswer;

                // Similar logic to MCQ styling
                let className = "h-32 text-xl font-bold border-2";

                if (isSelected && !isSubmitted) {
                    className += " border-indigo-500 bg-indigo-50 text-indigo-700";
                } else if (isSubmitted) {
                    if (isSelected && isCorrect) className += " border-green-500 bg-green-100 text-green-800";
                    else if (isSelected && !isCorrect) className += " border-red-500 bg-red-100 text-red-800";
                    else if (isCorrect) className += " border-green-500 bg-green-50 text-green-700 opacity-80";
                    else className += " opacity-50";
                }

                return (
                    <Button
                        key={option.id}
                        variant="outline"
                        className={cn(className)}
                        onClick={() => !isSubmitted && onSelect(option.id)}
                        disabled={isSubmitted}
                    >
                        {option.text}
                    </Button>
                );
            })}
        </div>
    );
}
