import React, { useState, useEffect } from 'react';
import { UserProgress, GithubRepo } from '../../types';
import { UserIcon, FireIcon, CheckCircleIcon, GithubIcon } from '../icons';
import { fetchUserRepos } from '../../services/githubService';

interface ProfilePageProps {
    userProgress: UserProgress;
    onToggleFeaturedProject: (repo: GithubRepo) => void;
    onBack: () => void;
}

const StatCard: React.FC<{ icon: React.ReactNode, label: string, value: string | number }> = ({ icon, label, value }) => (
    <div className="bg-slate-800 p-4 rounded-lg flex items-center space-x-4 border border-slate-700">
        {icon}
        <div>
            <p className="text-sm text-slate-400">{label}</p>
            <p className="text-xl font-bold">{value}</p>
        </div>
    </div>
);

const RepoCard: React.FC<{ repo: GithubRepo, isFeatured: boolean, onToggle: () => void }> = ({ repo, isFeatured, onToggle }) => (
    <div className="bg-slate-800 p-4 rounded-lg border border-slate-700 flex justify-between items-center">
        <div>
            <a href={repo.html_url} target="_blank" rel="noopener noreferrer" className="font-bold text-cyan-400 hover:underline">{repo.name}</a>
            <p className="text-sm text-slate-400 mt-1">{repo.description}</p>
            {repo.language && <p className="text-xs text-amber-300 mt-2">Language: {repo.language}</p>}
        </div>
        <button onClick={onToggle} className={`px-3 py-1 text-sm font-semibold rounded-full transition-colors ${isFeatured ? 'bg-amber-500 text-slate-900 hover:bg-amber-400' : 'bg-slate-700 text-slate-300 hover:bg-slate-600'}`}>
            {isFeatured ? '★ Featured' : '☆ Feature'}
        </button>
    </div>
);

const ProfilePage: React.FC<ProfilePageProps> = ({ userProgress, onToggleFeaturedProject, onBack }) => {
    const [repos, setRepos] = useState<GithubRepo[]>([]);
    const [isLoadingRepos, setIsLoadingRepos] = useState(false);

    useEffect(() => {
        if (userProgress.isGithubLinked && userProgress.githubUsername) {
            setIsLoadingRepos(true);
            fetchUserRepos(userProgress.githubUsername)
                .then(setRepos)
                .finally(() => setIsLoadingRepos(false));
        }
    }, [userProgress.isGithubLinked, userProgress.githubUsername]);

    const totalCompletedChallenges = Object.values(userProgress.completedChallenges).reduce((acc, val) => acc + val.length, 0);

    return (
        <div className="max-w-6xl mx-auto py-12">
            <button onClick={onBack} className="mb-8 bg-slate-700 hover:bg-slate-600 text-slate-100 font-bold py-2 px-4 rounded-lg transition-colors">
                &larr; Back to Dashboard
            </button>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Column: Profile Info */}
                <div className="lg:col-span-1 space-y-6">
                    <div className="bg-slate-800/50 p-6 rounded-lg border border-slate-700 text-center">
                        <div className="inline-block bg-slate-700 rounded-full p-4 mb-4 border-2 border-cyan-400">
                             <UserIcon className="w-16 h-16 text-cyan-400" />
                        </div>
                        <h1 className="text-3xl font-bold text-cyan-400">{userProgress.username}</h1>
                        <p className="text-slate-300 mt-2">{userProgress.bio}</p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
                        <StatCard icon={<CheckCircleIcon className="w-8 h-8 text-green-400"/>} label="Level" value={userProgress.level} />
                        <StatCard icon={<FireIcon className="w-8 h-8 text-amber-400"/>} label="Day Streak" value={userProgress.streak} />
                        <StatCard icon={<GithubIcon className="w-8 h-8 text-slate-300"/>} label="Completed" value={`${totalCompletedChallenges} Quests`} />
                    </div>
                </div>

                {/* Right Column: Projects & GitHub */}
                <div className="lg:col-span-2 space-y-8">
                     {/* Featured Projects */}
                    <div>
                        <h2 className="text-3xl font-bold mb-4">Featured Projects</h2>
                        <div className="bg-slate-800/50 p-6 rounded-lg border border-slate-700 space-y-4">
                            {userProgress.featuredProjects.length > 0 ? (
                                userProgress.featuredProjects.map(repo => (
                                    <RepoCard key={repo.id} repo={repo} isFeatured={true} onToggle={() => onToggleFeaturedProject(repo)} />
                                ))
                            ) : (
                                <p className="text-slate-400 text-center py-4">No featured projects yet. Link your GitHub account and select some repositories to showcase!</p>
                            )}
                        </div>
                    </div>

                    {/* GitHub Integration */}
                    <div>
                         <h2 className="text-3xl font-bold mb-4">GitHub Repositories</h2>
                         <div className="bg-slate-800/50 p-6 rounded-lg border border-slate-700 space-y-4">
                             {!userProgress.isGithubLinked ? (
                                <p className="text-slate-400 text-center py-4">Link your GitHub account in Settings to display your projects.</p>
                             ) : isLoadingRepos ? (
                                 <p className="text-slate-400 text-center py-4">Fetching repositories...</p>
                             ) : (
                                 repos.map(repo => {
                                     const isFeatured = userProgress.featuredProjects.some(p => p.id === repo.id);
                                     return <RepoCard key={repo.id} repo={repo} isFeatured={isFeatured} onToggle={() => onToggleFeaturedProject(repo)} />
                                 })
                             )}
                         </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProfilePage;
