import React, { useState, useMemo, useRef, useEffect } from 'react';
import { ErrorIcon, WandIcon } from './icons';
// FIX: Import Language type from `types.ts` and remove it from the codeEditorUtils import to break a circular dependency.
import type { Language } from '../types';
import { highlightCode, simpleFormatter, validateCode } from './codeEditorUtils';

// FIX: Removed `export { Language }` which was causing a circular definition error.
// Consumers should import the `Language` type from `types.ts` directly.

interface CodeEditorProps {
    code: Partial<Record<Language, string>>;
    onCodeChange: (language: Language, value: string) => void;
    visibleLanguages: Partial<Record<Language, boolean>>;
}

const getPreferredTab = (visibleLanguages: Partial<Record<Language, boolean>>): Language => {
    const priority: Language[] = ['javascript', 'typescript', 'python', 'php', 'go', 'sql', 'tailwindcss', 'css', 'html'];
    for (const lang of priority) {
        if (visibleLanguages[lang]) {
            return lang;
        }
    }
    const available = Object.keys(visibleLanguages).filter(lang => visibleLanguages[lang as Language]);
    return (available[0] as Language) || 'html';
};


const CodeEditor: React.FC<CodeEditorProps> = ({ code, onCodeChange, visibleLanguages }) => {
    const availableTabs = useMemo(() => 
        (Object.keys(code) as Language[]).filter(lang => visibleLanguages[lang]), 
    [visibleLanguages, code]);

    const [activeTab, setActiveTab] = useState<Language>(() => getPreferredTab(visibleLanguages));
    const [errors, setErrors] = useState<Record<number, string>>({});

    useEffect(() => {
        const preferred = getPreferredTab(visibleLanguages);
        if (preferred !== activeTab) {
            setActiveTab(preferred);
        }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [visibleLanguages]);
    
    useEffect(() => {
        const handler = setTimeout(() => {
            const newErrors = validateCode(code[activeTab] || '', activeTab);
            setErrors(newErrors);
        }, 500);

        return () => clearTimeout(handler);

    }, [code, activeTab]);

    const lineNumbersRef = useRef<HTMLDivElement>(null);
    const editorRef = useRef<HTMLTextAreaElement>(null);
    const highlightingRef = useRef<HTMLPreElement>(null);

    const lineCount = useMemo(() => (code[activeTab] || '').split('\n').length, [code, activeTab]);
    
    const highlightedCode = useMemo(() => highlightCode(code[activeTab] || '', activeTab), [code, activeTab]);
    
    const handleScroll = () => {
        if (lineNumbersRef.current && editorRef.current && highlightingRef.current) {
            const scrollTop = editorRef.current.scrollTop;
            lineNumbersRef.current.scrollTop = scrollTop;
            highlightingRef.current.scrollTop = scrollTop;
            
            const scrollLeft = editorRef.current.scrollLeft;
            highlightingRef.current.scrollLeft = scrollLeft;
        }
    };
    
    const handleCodeInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        onCodeChange(activeTab, e.target.value);
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
        const textarea = e.currentTarget;
        const { value, selectionStart, selectionEnd } = textarea;

        if (e.key === 'Tab') {
            e.preventDefault();
            const tab = '  '; // 2 spaces for tab
            const newValue = value.substring(0, selectionStart) + tab + value.substring(selectionEnd);
            onCodeChange(activeTab, newValue);
            
            setTimeout(() => {
                textarea.selectionStart = textarea.selectionEnd = selectionStart + tab.length;
            }, 0);
        }
        
        if (e.key === 'Enter') {
            e.preventDefault();
            const lines = value.substring(0, selectionStart).split('\n');
            const currentLine = lines[lines.length - 1];
            const indentation = currentLine.match(/^\s*/)?.[0] || '';
            
            const newValue = value.substring(0, selectionStart) + '\n' + indentation + value.substring(selectionEnd);
            onCodeChange(activeTab, newValue);

            setTimeout(() => {
                textarea.selectionStart = textarea.selectionEnd = selectionStart + 1 + indentation.length;
            }, 0);
        }
    };
    
    const handleFormatCode = () => {
        const currentCode = code[activeTab] || '';
        const formatted = simpleFormatter(currentCode, activeTab);
        onCodeChange(activeTab, formatted);
    };

    if (availableTabs.length === 0) {
        return (
            <div className="bg-slate-900 border border-slate-700 rounded-lg flex justify-center items-center h-[524px]">
                <p className="text-slate-500">Generating challenge code...</p>
            </div>
        );
    }

    const editorStyles: React.CSSProperties = {
        lineHeight: '1.5rem',
        padding: '0.75rem',
        fontFamily: "'Roboto Mono', monospace",
        fontSize: '14px',
        whiteSpace: 'pre',
        wordWrap: 'normal',
        overflowX: 'auto',
    };

    return (
        <div className="bg-slate-900 border border-slate-700 rounded-lg overflow-hidden flex flex-col h-[524px]">
            <div className="flex bg-slate-800 border-b border-slate-700 p-2 items-center justify-between">
                 <div className="flex items-center">
                    <label htmlFor="language-select" className="text-sm font-medium text-slate-400 mr-3">Language:</label>
                    <select
                        id="language-select"
                        value={activeTab}
                        onChange={(e) => setActiveTab(e.target.value as Language)}
                        className="bg-slate-700 text-cyan-400 border border-slate-600 rounded-md text-sm py-1 px-2 focus:ring-2 focus:ring-cyan-500 focus:outline-none"
                    >
                        {availableTabs.map(lang => (
                            <option key={lang} value={lang}>
                            {lang.toUpperCase()}
                            </option>
                        ))}
                    </select>
                 </div>
                 <button 
                    onClick={handleFormatCode}
                    title="Format Code"
                    className="flex items-center space-x-2 text-slate-300 hover:text-cyan-400 transition-colors px-3 py-1 bg-slate-700 hover:bg-slate-600 rounded-md text-sm"
                 >
                    <WandIcon className="w-4 h-4" />
                    <span>Format</span>
                </button>
            </div>
            <div className="flex flex-grow overflow-hidden">
                <div
                    ref={lineNumbersRef}
                    className="bg-slate-900 text-slate-500 select-none overflow-y-hidden"
                    style={{ ...editorStyles, width: '50px', overflowX: 'hidden' }}
                    aria-hidden="true"
                >
                    {Array.from({ length: lineCount }, (_, i) => i + 1).map(lineNumber => (
                        <div key={lineNumber} className="flex items-center justify-end h-[1.5rem] relative pr-4">
                           {errors[lineNumber] && (
                                <div className="absolute left-0 top-1/2 -translate-y-1/2" title={errors[lineNumber]}>
                                     <ErrorIcon className="w-4 h-4 text-red-500" />
                                </div>
                            )}
                            <span>{lineNumber}</span>
                        </div>
                    ))}
                </div>

                <div className="relative flex-grow h-full">
                     <textarea
                        ref={editorRef}
                        value={code[activeTab] || ''}
                        onChange={handleCodeInputChange}
                        onScroll={handleScroll}
                        onKeyDown={handleKeyDown}
                        placeholder={`// Your ${activeTab} code goes here...`}
                        className="absolute top-0 left-0 w-full h-full bg-transparent text-transparent resize-none focus:outline-none z-10"
                        style={{ ...editorStyles, caretColor: '#22d3ee', whiteSpace: 'pre', wordWrap: 'normal', overflowX: 'auto' }}
                        spellCheck="false"
                        autoCapitalize="off"
                        autoComplete="off"
                        autoCorrect="off"
                    />
                    <pre
                        ref={highlightingRef}
                        aria-hidden="true"
                        className="absolute top-0 left-0 w-full h-full text-slate-100 overflow-hidden pointer-events-none"
                        style={editorStyles}
                    >
                        <code
                            dangerouslySetInnerHTML={{ __html: highlightedCode + '\n' }}
                        />
                    </pre>
                </div>
            </div>
        </div>
    );
};

export default CodeEditor;
