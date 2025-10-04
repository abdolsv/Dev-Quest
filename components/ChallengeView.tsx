import React, { useState, useEffect, useCallback, useMemo } from 'react';
// FIX: Import `Language` type from `types.ts` as a consequence of fixing the circular dependency in CodeEditor.
import type { Language } from '../types';
import { Zone, Challenge, Feedback, Path } from '../types';
import { ZONES } from '../constants';
import { generateChallenge, evaluateCode } from '../services/geminiService';
import { CheckCircleIcon, XCircleIcon } from './icons';
import CodeEditor from './CodeEditor';

interface ChallengeViewProps {
    zone: Zone;
    userLevel: number;
    onComplete: (challengeId: string) => void;
    onBack: () => void;
}

const LoadingSpinner: React.FC = () => (
    <div className="flex justify-center items-center h-full">
        <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-cyan-400"></div>
    </div>
);

const ChallengeView: React.FC<ChallengeViewProps> = ({ zone, userLevel, onComplete, onBack }) => {
    const [challenge, setChallenge] = useState<Challenge | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [feedback, setFeedback] = useState<Feedback | null>(null);
    const [userCode, setUserCode] = useState<Challenge['starterCode']>({ html: '', css: '', javascript: '', python: '', go: '', typescript: '', sql: '', php: '', tailwindcss: '' });
    
    const fetchNewChallenge = useCallback(async () => {
        setIsLoading(true);
        setError(null);
        setFeedback(null);
        try {
            const newChallenge = await generateChallenge(zone, userLevel);
            setChallenge(newChallenge);
            setUserCode(prev => ({ ...prev, ...newChallenge.starterCode }));
        } catch (err: any) {
            setError(err.message);
        } finally {
            setIsLoading(false);
        }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [zone, userLevel]);

    useEffect(() => {
        fetchNewChallenge();
    }, [fetchNewChallenge]);

    const handleCodeChange = (language: Language, value: string) => {
        setUserCode(prev => ({ ...prev, [language]: value }));
    };

    const handleSubmit = async () => {
        if (!challenge) return;
        setIsSubmitting(true);
        setError(null);
        setFeedback(null);
        try {
            const result = await evaluateCode(challenge, userCode);
            setFeedback(result);
        } catch (err: any) {
            setError(err.message);
        } finally {
            setIsSubmitting(false);
        }
    };
    
    const previewSrcDoc = useMemo(() => {
        const tailwindScript = zone.id === 'tailwindcss' ? '<script src="https://cdn.tailwindcss.com"></script>' : '';
        const finalCss = zone.id === 'tailwindcss' ? userCode.tailwindcss : userCode.css;

        return `
            <html>
                <head>
                    ${tailwindScript}
                    <style>${finalCss}</style>
                </head>
                <body>
                    ${userCode.html}
                    <script>${userCode.javascript || userCode.typescript || ''}</script>
                </body>
            </html>
        `;
    }, [userCode, zone.id]);
    
    const visibleLanguages = useMemo(() => {
        if (!challenge) return {};
        return {
            html: challenge.starterCode.html !== undefined || zone.id === 'html' || zone.id === 'tailwindcss',
            css: challenge.starterCode.css !== undefined || zone.id === 'css',
            tailwindcss: challenge.starterCode.tailwindcss !== undefined || zone.id === 'tailwindcss',
            javascript: challenge.starterCode.javascript !== undefined || ['javascript', 'react', 'node'].includes(zone.id),
            typescript: challenge.starterCode.typescript !== undefined || zone.id === 'typescript',
            python: challenge.starterCode.python !== undefined || zone.id === 'python',
            php: challenge.starterCode.php !== undefined || zone.id === 'php',
            go: challenge.starterCode.go !== undefined || zone.id === 'go',
            sql: challenge.starterCode.sql !== undefined || zone.id === 'sql',
        };
    }, [challenge, zone.id]);

    const showPreview = useMemo(() => {
        const currentZoneInfo = ZONES.find(z => z.id === zone.id);
        return currentZoneInfo?.path === Path.WebWeaver;
    }, [zone.id]);

    if (isLoading) return <div className="text-center p-10"><LoadingSpinner /> <p className="mt-4 text-slate-400">Conjuring a challenge...</p></div>;
    if (error && !challenge) return <div className="text-center p-10 text-red-400">{error}</div>;
    if (!challenge) return null;

    return (
        <div className="space-y-6">
            <button onClick={onBack} className="bg-slate-700 hover:bg-slate-600 text-slate-100 font-bold py-2 px-4 rounded-lg transition-colors">&larr; Back to Zones</button>

            <div className="bg-slate-800/50 p-6 rounded-lg border border-slate-700">
                <h2 className="text-3xl font-bold text-cyan-400">{challenge.title}</h2>
                <p className="text-slate-300 mt-2">{challenge.description}</p>
                <p className="mt-4 font-semibold text-amber-300">Objective: {challenge.objective}</p>
            </div>

            <div className={showPreview ? "grid lg:grid-cols-2 gap-6" : "grid grid-cols-1 gap-6"}>
                 <div className={!showPreview ? "max-w-4xl mx-auto w-full" : ""}>
                    <CodeEditor
                        code={userCode}
                        onCodeChange={handleCodeChange}
                        visibleLanguages={visibleLanguages}
                    />
                 </div>
                 {showPreview && (
                    <div>
                        <h3 className="text-lg font-bold mb-2">Live Preview</h3>
                        <iframe
                            title="preview"
                            srcDoc={previewSrcDoc}
                            className="w-full h-[500px] bg-white rounded-md border border-slate-700"
                            sandbox="allow-scripts"
                        />
                    </div>
                 )}
            </div>

            <div className="flex justify-end">
                <button onClick={handleSubmit} disabled={isSubmitting} className="px-8 py-3 bg-cyan-500 text-slate-900 font-bold rounded-lg hover:bg-cyan-400 disabled:bg-slate-600 disabled:cursor-not-allowed transition-colors flex items-center">
                    {isSubmitting && <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-slate-900 mr-3"></div>}
                    {isSubmitting ? 'Evaluating...' : 'Submit Code'}
                </button>
            </div>

            {error && <div className="text-center p-4 bg-red-900/50 border border-red-500 rounded-lg">{error}</div>}
            
            {feedback && (
                <div className={`p-6 rounded-lg border ${feedback.isCorrect ? 'bg-green-900/50 border-green-500' : 'bg-red-900/50 border-red-500'}`}>
                    <div className="flex items-center space-x-3 mb-4">
                        {feedback.isCorrect ? <CheckCircleIcon className="w-8 h-8 text-green-400" /> : <XCircleIcon className="w-8 h-8 text-red-400" />}
                        <h3 className="text-2xl font-bold">{feedback.isCorrect ? 'Success!' : 'Not Quite...'}</h3>
                    </div>
                    <p className="text-slate-300 mb-4">{feedback.feedback}</p>
                    <p className="text-slate-300 mb-4">{feedback.explanation}</p>
                    <h4 className="font-semibold text-slate-100 mb-2">Suggested Solution:</h4>
                    <pre className="bg-slate-900 p-4 rounded-md overflow-x-auto"><code className="text-cyan-300">{feedback.correctedCode}</code></pre>
                    {feedback.isCorrect && (
                        <div className="mt-6 flex justify-end">
                             <button onClick={() => onComplete(challenge.id)} className="px-6 py-2 bg-green-500 text-slate-900 font-bold rounded-lg hover:bg-green-400 transition-colors">
                                Continue &rarr;
                            </button>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default ChallengeView;
