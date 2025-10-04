import React, { useState } from 'react';
import { Project, UserProgress } from '../types';
import CodeEditor from './CodeEditor';
import { CheckCircleIcon, TrophyIcon } from './icons';

interface ProjectViewProps {
    project: Project;
    userProgress: UserProgress;
    onCompleteProject: (project: Project) => void;
    onBack: () => void;
}

const ProjectView: React.FC<ProjectViewProps> = ({ project, userProgress, onCompleteProject, onBack }) => {
    const [activeTab, setActiveTab] = useState<'requirements' | 'solution'>('requirements');
    const [showSolution, setShowSolution] = useState(false);
    
    const isCompleted = userProgress.completedProjects.includes(project.id);

    const handleComplete = () => {
        if (!isCompleted) {
            onCompleteProject(project);
        }
    };
    
    return (
        <div className="max-w-6xl mx-auto py-12">
            <button onClick={onBack} className="mb-8 bg-slate-700 hover:bg-slate-600 text-slate-100 font-bold py-2 px-4 rounded-lg transition-colors">
                &larr; Back to Dashboard
            </button>
            
            <div className="bg-slate-800/50 p-8 rounded-lg border border-slate-700">
                <div className="flex justify-between items-start">
                    <div>
                        <h1 className="text-4xl font-bold text-amber-300">{project.title}</h1>
                        <p className="text-slate-400 mt-2">{project.description}</p>
                    </div>
                    {isCompleted && (
                         <div className="flex items-center space-x-2 text-green-400 bg-green-900/50 border border-green-700 px-4 py-2 rounded-lg">
                            <TrophyIcon className="w-6 h-6" />
                            <span className="font-bold">Project Completed</span>
                        </div>
                    )}
                </div>


                <div className="my-8 border-b border-slate-700 flex space-x-4">
                    <button 
                        onClick={() => setActiveTab('requirements')}
                        className={`py-2 px-4 font-semibold transition-colors ${activeTab === 'requirements' ? 'text-cyan-400 border-b-2 border-cyan-400' : 'text-slate-400 hover:text-slate-100'}`}
                    >
                        Requirements
                    </button>
                    <button 
                        onClick={() => setActiveTab('solution')}
                        className={`py-2 px-4 font-semibold transition-colors ${activeTab === 'solution' ? 'text-cyan-400 border-b-2 border-cyan-400' : 'text-slate-400 hover:text-slate-100'}`}
                    >
                        Solution
                    </button>
                </div>

                <div>
                    {activeTab === 'requirements' && (
                        <div className="prose prose-invert text-slate-300">
                            <h2 className="text-2xl font-bold text-slate-100">User Stories</h2>
                            <ul className="list-disc pl-5 space-y-2">
                                {project.requirements.map((req, i) => <li key={i}>{req}</li>)}
                            </ul>
                        </div>
                    )}

                    {activeTab === 'solution' && (
                        <div>
                            {!showSolution ? (
                                <div className="text-center p-8 bg-slate-900 rounded-lg">
                                    <h3 className="text-xl font-bold">Ready to see the solution?</h3>
                                    <p className="text-slate-400 my-2">Try to build the project yourself first for the best learning experience!</p>
                                    <button onClick={() => setShowSolution(true)} className="mt-4 px-6 py-2 bg-cyan-500 text-slate-900 font-bold rounded-lg hover:bg-cyan-400">
                                        Reveal Solution
                                    </button>
                                </div>
                            ) : (
                                <div className="space-y-6">
                                    <div>
                                        <h3 className="text-2xl font-bold mb-2">Approach</h3>
                                        <p className="text-slate-300">{project.solution.explanation}</p>
                                    </div>
                                    <div>
                                         <h3 className="text-2xl font-bold mb-4">Example Code</h3>
                                         <div className="space-y-4">
                                            {Object.entries(project.solution.code).map(([lang, code]) => (
                                                code && <div key={lang}>
                                                    <h4 className="font-bold text-lg text-cyan-300 mb-2 capitalize">{lang}</h4>
                                                    <div className="bg-slate-900 p-4 rounded-md border border-slate-700">
                                                        <pre><code dangerouslySetInnerHTML={{ __html: code.replace(/</g, '&lt;').replace(/>/g, '&gt;') }} /></pre>
                                                    </div>
                                                </div>
                                            ))}
                                         </div>
                                    </div>
                                     <div className="mt-8 pt-6 border-t border-slate-700 flex justify-end">
                                        <button 
                                            onClick={handleComplete}
                                            disabled={isCompleted}
                                            className="px-8 py-3 bg-green-600 text-white font-bold rounded-lg hover:bg-green-500 disabled:bg-slate-600 disabled:cursor-not-allowed transition-colors flex items-center space-x-2"
                                        >
                                            {isCompleted ? <TrophyIcon className="w-5 h-5"/> : <CheckCircleIcon className="w-5 h-5"/>}
                                            <span>{isCompleted ? 'Completed!' : `Mark as Complete (+${project.xp} XP)`}</span>
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ProjectView;