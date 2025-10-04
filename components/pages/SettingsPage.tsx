import React, { useState, useEffect } from 'react';
import { UserProgress } from '../../types';

interface SettingsPageProps {
    userProgress: UserProgress;
    onUpdateProfile: (newProfile: { username: string; bio: string; githubUsername: string }) => void;
    onLinkGithub: () => void;
    onBack: () => void;
}

const SettingsPage: React.FC<SettingsPageProps> = ({ userProgress, onUpdateProfile, onLinkGithub, onBack }) => {
    const [username, setUsername] = useState(userProgress.username);
    const [bio, setBio] = useState(userProgress.bio);
    const [githubUsername, setGithubUsername] = useState(userProgress.githubUsername);
    const [isSaved, setIsSaved] = useState(false);

    const handleSave = (e: React.FormEvent) => {
        e.preventDefault();
        onUpdateProfile({ username, bio, githubUsername });
        setIsSaved(true);
    };

    useEffect(() => {
        if (isSaved) {
            const timer = setTimeout(() => setIsSaved(false), 3000);
            return () => clearTimeout(timer);
        }
    }, [isSaved]);

    return (
        <div className="max-w-4xl mx-auto py-12">
            <button onClick={onBack} className="mb-8 bg-slate-700 hover:bg-slate-600 text-slate-100 font-bold py-2 px-4 rounded-lg transition-colors">
                &larr; Back to Dashboard
            </button>
            <h1 className="text-5xl font-bold text-cyan-400 mb-6">Settings</h1>
            
            <form onSubmit={handleSave} className="bg-slate-800/50 p-8 rounded-lg border border-slate-700 space-y-6">
                {/* Profile Settings */}
                <div>
                    <h2 className="text-2xl font-bold text-slate-100 mb-4">Public Profile</h2>
                    <div className="space-y-4">
                        <div>
                            <label htmlFor="username" className="block text-sm font-medium text-slate-300 mb-1">Display Name</label>
                            <input
                                type="text"
                                id="username"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                className="w-full bg-slate-900 border border-slate-600 rounded-md py-2 px-3 focus:ring-2 focus:ring-cyan-500 focus:outline-none"
                            />
                        </div>
                        <div>
                            <label htmlFor="bio" className="block text-sm font-medium text-slate-300 mb-1">Bio</label>
                            <textarea
                                id="bio"
                                value={bio}
                                onChange={(e) => setBio(e.target.value)}
                                rows={3}
                                className="w-full bg-slate-900 border border-slate-600 rounded-md py-2 px-3 focus:ring-2 focus:ring-cyan-500 focus:outline-none"
                            />
                        </div>
                    </div>
                </div>

                {/* GitHub Integration */}
                <div>
                    <h2 className="text-2xl font-bold text-slate-100 mb-4">GitHub Integration</h2>
                     <div className="space-y-4">
                        <div>
                            <label htmlFor="githubUsername" className="block text-sm font-medium text-slate-300 mb-1">GitHub Username</label>
                            <div className="flex space-x-2">
                                <input
                                    type="text"
                                    id="githubUsername"
                                    placeholder="your-github-handle"
                                    value={githubUsername}
                                    onChange={(e) => setGithubUsername(e.target.value)}
                                    className="flex-grow bg-slate-900 border border-slate-600 rounded-md py-2 px-3 focus:ring-2 focus:ring-cyan-500 focus:outline-none"
                                />
                                <button
                                    type="button"
                                    onClick={onLinkGithub}
                                    disabled={!githubUsername || userProgress.isGithubLinked}
                                    className="px-4 py-2 bg-slate-700 text-slate-100 font-bold rounded-lg hover:bg-slate-600 disabled:bg-slate-800 disabled:text-slate-500 disabled:cursor-not-allowed transition-colors"
                                >
                                    {userProgress.isGithubLinked ? '✓ Linked' : 'Link Account'}
                                </button>
                            </div>
                            <p className="text-xs text-slate-400 mt-1">Link your account to display your repositories on your profile.</p>
                        </div>
                    </div>
                </div>
                
                 <div className="pt-6 border-t border-slate-700 flex justify-end items-center">
                    {isSaved && <p className="text-green-400 mr-4 transition-opacity duration-300">Changes saved!</p>}
                    <button type="submit" className="px-6 py-2 bg-cyan-500 text-slate-900 font-bold rounded-lg hover:bg-cyan-400 transition-colors">
                        Save Profile
                    </button>
                 </div>
            </form>
        </div>
    );
};

export default SettingsPage;
