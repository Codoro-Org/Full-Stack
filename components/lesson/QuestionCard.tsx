import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { tr } from '@/lib/tr';

interface QuestionCardProps {
    questionText: string;
    children: React.ReactNode;
}

export function QuestionCard({ questionText, children }: QuestionCardProps) {
    return (
        <div className="space-y-8 w-full max-w-3xl mx-auto px-4">
            <h2 className="text-2xl md:text-3xl font-extrabold text-gray-800 dark:text-gray-100 text-left leading-tight">
                {questionText}
            </h2>
            <div className="space-y-6">
                {children}
            </div>
        </div>
    );
}
