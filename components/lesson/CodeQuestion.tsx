import { useState, useEffect } from 'react';
import CodeMirror from '@uiw/react-codemirror';
import { python } from '@codemirror/lang-python';
import { vscodeDark } from '@uiw/codemirror-theme-vscode';
import { Button } from '@/components/ui/button';
import { Play, RotateCcw, Terminal } from 'lucide-react';
import { usePyodide } from '@/hooks/usePyodide';
import { tr } from '@/lib/tr';
import { cn } from '@/lib/utils';

interface CodeQuestionProps {
    codeSnippet?: string; // Optional starter code
    value: string;
    onChange: (val: string) => void;
    isSubmitted: boolean;
}

export function CodeQuestion({ codeSnippet, value, onChange, isSubmitted }: CodeQuestionProps) {
    const { execute, isLoading, lastResult, setLastResult } = usePyodide();
    const [localValue, setLocalValue] = useState(value || codeSnippet || '');

    // Sync with parent value if it changes
    useEffect(() => {
        if (value !== localValue) {
            setLocalValue(value || codeSnippet || '');
        }
    }, [value, codeSnippet]);

    const handleRun = async () => {
        await execute(localValue);
    };

    const handleReset = () => {
        setLocalValue(codeSnippet || '');
        onChange(codeSnippet || '');
        setLastResult(null);
    };

    const handleEditorChange = (val: string) => {
        setLocalValue(val);
        onChange(val);
    };

    return (
        <div className="flex flex-col space-y-4 w-full max-w-4xl mx-auto">
            {/* Editor Container */}
            <div className="relative border-2 border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden bg-[#1e1e1e]">
                <div className="bg-gray-100 dark:bg-gray-800 px-4 py-2 flex items-center justify-between border-b dark:border-gray-700">
                    <div className="flex items-center space-x-2">
                        <div className="w-3 h-3 rounded-full bg-red-400" />
                        <div className="w-3 h-3 rounded-full bg-yellow-400" />
                        <div className="w-3 h-3 rounded-full bg-green-400" />
                        <span className="ml-2 text-xs font-bold text-gray-500 uppercase tracking-widest">Python Editor</span>
                    </div>
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={handleReset}
                        disabled={isSubmitted || isLoading}
                        className="h-8 px-2 text-gray-500 hover:text-indigo-600"
                    >
                        <RotateCcw size={14} className="mr-1" />
                        {tr.common?.retry || 'Sıfırla'}
                    </Button>
                </div>

                <CodeMirror
                    value={localValue}
                    height="200px"
                    theme={vscodeDark}
                    extensions={[python()]}
                    onChange={handleEditorChange}
                    editable={!isSubmitted}
                    className="text-lg"
                />

                {/* Run Button Overlay */}
                <div className="absolute right-4 bottom-4">
                    <Button
                        onClick={handleRun}
                        disabled={isLoading || isSubmitted}
                        className={cn(
                            "btn-duo-green h-12 px-6",
                            isLoading && "opacity-70"
                        )}
                    >
                        {isLoading ? (
                            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2" />
                        ) : (
                            <Play size={20} className="mr-2 fill-current" />
                        )}
                        {isLoading ? 'Çalışıyor...' : 'ÇALIŞTIR'}
                    </Button>
                </div>
            </div>

            {/* Output Pane */}
            <div className="bg-gray-900 border-2 border-gray-800 rounded-xl p-4 min-h-[100px] font-mono text-sm relative">
                <div className="flex items-center text-gray-500 mb-2 border-b border-gray-800 pb-2">
                    <Terminal size={14} className="mr-2" />
                    <span className="text-xs font-bold uppercase tracking-widest">Konsol Çıktısı</span>
                </div>

                {lastResult ? (
                    <div className="space-y-1">
                        {lastResult.error ? (
                            <div className="text-red-400">{lastResult.error}</div>
                        ) : (
                            <div className="text-green-400 whitespace-pre-wrap">{lastResult.output || '> (Çıktı yok)'}</div>
                        )}
                    </div>
                ) : (
                    <div className="text-gray-600 italic">Kodu çalıştırın ve sonucu görün...</div>
                )}
            </div>
        </div>
    );
}
