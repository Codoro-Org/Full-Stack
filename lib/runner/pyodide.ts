export interface RunResult {
    output: string;
    error?: string;
}

let pyodideInstance: any = null;
let isLoading = false;
let loadPromise: Promise<any> | null = null;

export async function loadPyodide() {
    if (pyodideInstance) return pyodideInstance;
    if (loadPromise) return loadPromise;

    loadPromise = new Promise(async (resolve, reject) => {
        try {
            // Load the script if not already present
            if (!(window as any).loadPyodide) {
                const script = document.createElement('script');
                script.src = 'https://cdn.jsdelivr.net/pyodide/v0.25.0/full/pyodide.js';
                script.async = true;
                document.head.appendChild(script);

                await new Promise((res) => {
                    script.onload = res;
                });
            }

            pyodideInstance = await (window as any).loadPyodide({
                indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.25.0/full/',
                stdout: (text: string) => {
                    console.log('Pyodide Stdout:', text);
                }
            });

            resolve(pyodideInstance);
        } catch (err) {
            loadPromise = null;
            reject(err);
        }
    });

    return loadPromise;
}

export async function runPython(code: string): Promise<RunResult> {
    try {
        const pyodide = await loadPyodide();

        let output = '';
        // Capture stdout
        pyodide.setStdout({
            batched: (text: string) => {
                output += text + '\n';
            }
        });

        await pyodide.runPythonAsync(code);

        return { output: output.trim() };
    } catch (err: any) {
        return {
            output: '',
            error: err.message || 'Error running Python code'
        };
    }
}
