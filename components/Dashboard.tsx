import React from 'react';
import { Path, UserProgress, Project } from '../types';
import { ZONES, PROJECTS } from '../constants';
import { HtmlIcon, NodeIcon, SqlIcon, LockIcon, TrophyIcon } from './icons';

interface DashboardProps {
    userProgress: UserProgress;
    onSelectPath: (path: Path) => void;
    onSelectProject: (project: Project) => void;
}

const PathCard: React.FC<{
    path: Path;
    icon: React.ReactNode;
    description: string;
    onSelect: () => void;
    userProgress: UserProgress;
}> = ({ path, icon, description, onSelect, userProgress }) => {
    const pathZones = ZONES.filter(z => z.path === path);
    const totalZones = pathZones.length;
    const completedZones = pathZones.filter(z => (userProgress.completedChallenges[z.id]?.length || 0) > 0).length;
    const progress = totalZones > 0 ? (completedZones / totalZones) * 100 : 0;
    
    return (
        <div 
            onClick={onSelect}
            className="bg-slate-800 rounded-lg p-6 border border-slate-700 transition-all duration-300 hover:border-cyan-400 hover:shadow-lg hover:shadow-cyan-500/10 transform hover:-translate-y-1 cursor-pointer"
        >
            <div className="flex items-center space-x-4 mb-4">
                <div className="bg-slate-700 p-3 rounded-lg">{icon}</div>
                <div>
                    <h3 className="text-xl font-bold text-slate-100">{path}</h3>
                    <p className="text-slate-400 text-sm">{description}</p>
                </div>
            </div>
            <div>
                <div className="flex justify-between items-center text-sm text-slate-400 mb-1">
                    <span>Progress</span>
                    <span>{completedZones} / {totalZones} Zones</span>
                </div>
                <div className="w-full bg-slate-700 rounded-full h-1.5">
                    <div className="bg-cyan-400 h-1.5 rounded-full" style={{ width: `${progress}%` }}></div>
                </div>
            </div>
        </div>
    );
};

const ProjectCard: React.FC<{
    project: Project;
    onSelect: () => void;
    isLocked: boolean;
    isCompleted: boolean;
}> = ({ project, onSelect, isLocked, isCompleted }) => {
    const Icon = project.icon;
    const cardClasses = `bg-slate-800 rounded-lg p-6 border border-slate-700 transition-all duration-300 flex flex-col justify-between h-full ${
        isLocked 
        ? 'opacity-50 cursor-not-allowed' 
        : 'hover:border-amber-400 hover:shadow-lg hover:shadow-amber-500/10 transform hover:-translate-y-1 cursor-pointer'
    }`;
    
    return (
        <div className={cardClasses} onClick={!isLocked ? onSelect : undefined}>
            <div>
                <div className="flex items-center space-x-4 mb-3">
                    <div className="bg-slate-700 p-3 rounded-lg"><Icon className="w-8 h-8 text-amber-300"/></div>
                    <div>
                        <h3 className="text-xl font-bold text-slate-100">{project.title}</h3>
                         {isCompleted && (
                            <div className="flex items-center space-x-1 text-sm text-green-400 mt-1">
                                <TrophyIcon className="w-4 h-4" />
                                <span>Completed</span>
                            </div>
                        )}
                    </div>
                </div>
                <p className="text-slate-400 text-sm mb-4">{project.description}</p>
            </div>
            {isLocked ? (
                 <div className="mt-auto flex items-center space-x-2 text-amber-400 text-sm font-bold">
                    <LockIcon className="w-4 h-4" />
                    <span>Requires Level {project.levelRequired}</span>
                </div>
            ) : (
                <button className="mt-auto w-full text-center bg-amber-500/10 text-amber-300 font-bold py-2 px-4 rounded-lg group-hover:bg-amber-500/20 transition-colors">
                    View Project
                </button>
            )}
        </div>
    );
};

const Dashboard: React.FC<DashboardProps> = ({ userProgress, onSelectPath, onSelectProject }) => {
    const paths = [
        {
            path: Path.WebWeaver,
            icon: <HtmlIcon className="w-8 h-8 text-cyan-400" />,
            description: "Master the art of front-end development, from HTML to React.",
        },
        {
            path: Path.BackendBrawler,
            icon: <NodeIcon className="w-8 h-8 text-green-400" />,
            description: "Forge powerful server-side applications and APIs.",
        },
        {
            path: Path.DataDuelist,
            icon: <SqlIcon className="w-8 h-8 text-amber-400" />,
            description: "Learn to command databases and manage information.",
        }
    ];

    return (
        <div className="max-w-6xl mx-auto space-y-16">
            <div>
                <h1 className="text-4xl font-bold text-slate-100 mb-2">Welcome back, {userProgress.username}!</h1>
                <p className="text-lg text-slate-400">Continue your journey. Choose a path to train your skills.</p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {paths.map(p => (
                    <PathCard 
                        key={p.path}
                        path={p.path}
                        icon={p.icon}
                        description={p.description}
                        onSelect={() => onSelectPath(p.path)}
                        userProgress={userProgress}
                    />
                ))}
            </div>
            
            <div>
                 <h2 className="text-3xl font-bold text-slate-100 mb-6">Project Guild</h2>
                 <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {PROJECTS.map(project => {
                        const isLocked = userProgress.level < project.levelRequired;
                        const isCompleted = userProgress.completedProjects.includes(project.id);
                        return (
                            <ProjectCard 
                                key={project.id}
                                project={project}
                                onSelect={() => onSelectProject(project)}
                                isLocked={isLocked}
                                isCompleted={isCompleted}
                            />
                        )
                    })}
                 </div>
            </div>
        </div>
    );
};

export default Dashboard;