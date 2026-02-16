import { useState, useCallback } from 'react';
import { runPython, RunResult } from '@/lib/runner/pyodide';

export function usePyodide() {
    const [isLoading, setIsLoading] = useState(false);
    const [lastResult, setLastResult] = useState<RunResult | null>(null);

    const execute = useCallback(async (code: string) => {
        setIsLoading(true);
        try {
            const result = await runPython(code);
            setLastResult(result);
            return result;
        } finally {
            setIsLoading(false);
        }
    }, []);

    return {
        execute,
        isLoading,
        lastResult,
        setLastResult
    };
}
