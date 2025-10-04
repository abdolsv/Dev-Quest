import React from 'react';

interface LoginPageProps {
    onBack: () => void;
    onLogin: () => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onBack, onLogin }) => {
    return (
        <div className="max-w-md mx-auto mt-16 text-center">
             <button onClick={onBack} className="mb-8 bg-slate-700 hover:bg-slate-600 text-slate-100 font-bold py-2 px-4 rounded-lg transition-colors">
                &larr; Back to Home
            </button>
            <div className="bg-slate-800 border border-slate-700 rounded-lg shadow-2xl shadow-cyan-500/20 p-8">
                <h1 className="text-3xl font-bold text-cyan-400 mb-4">Login or Register</h1>
                <p className="text-slate-400 mb-8">
                    Account functionality is coming soon! For now, your progress is saved locally in your browser.
                </p>
                
                <div className="space-y-4">
                     <button disabled className="w-full bg-slate-700 py-3 rounded-lg font-semibold hover:bg-slate-600 transition-colors cursor-not-allowed">
                        Sign in with GitHub (Soon)
                    </button>
                     <button disabled className="w-full bg-slate-700 py-3 rounded-lg font-semibold hover:bg-slate-600 transition-colors cursor-not-allowed">
                        Sign in with Google (Soon)
                    </button>
                </div>

                <div className="my-6 text-slate-500 text-sm">
                    OR
                </div>

                <div className="space-y-4">
                    <p className="text-sm text-slate-500">No email needed for now!</p>
                    <button onClick={onLogin} className="w-full bg-cyan-500 text-slate-900 font-bold py-3 rounded-lg hover:bg-cyan-400 transition-colors">
                        Continue & Enter DevQuest
                    </button>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;