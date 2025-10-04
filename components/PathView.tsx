import React from 'react';
import { Path, Zone, UserProgress } from '../types';
import { ZONES } from '../constants';
import { LockIcon, CheckIcon } from './icons';

interface PathViewProps {
    path: Path;
    userProgress: UserProgress;
    onStartChallenge: (zone: Zone) => void;
    onBack: () => void;
}

const ZoneCard: React.FC<{ zone: Zone; onSelect: () => void; isLocked: boolean; completedCount: number }> = ({ zone, onSelect, isLocked, completedCount }) => {
    const Icon = zone.icon;
    const cardClasses = `bg-slate-800 rounded-lg p-6 border border-slate-700 transition-all duration-300 flex items-center space-x-4 ${
        isLocked 
        ? 'opacity-50 cursor-not-allowed' 
        : 'hover:border-cyan-400 hover:shadow-lg hover:shadow-cyan-500/10 transform hover:-translate-y-1 cursor-pointer'
    }`;
    
    const hasProgress = completedCount > 0;

    return (
        <div className={cardClasses} onClick={!isLocked ? onSelect : undefined}>
            <div className="bg-slate-700 p-3 rounded-lg relative">
                <Icon className="w-8 h-8 text-cyan-400" />
                {hasProgress && (
                    <div className="absolute -top-1 -right-1 bg-green-500 rounded-full w-4 h-4 flex items-center justify-center border-2 border-slate-800">
                        <CheckIcon className="w-3 h-3 text-slate-900" />
                    </div>
                )}
            </div>
            <div>
                <h3 className="text-xl font-bold text-slate-100">{zone.name}</h3>
                <p className="text-slate-400 text-sm">{zone.description}</p>
            </div>
            {isLocked && (
                <div className="ml-auto flex items-center space-x-2 text-amber-400">
                    <LockIcon className="w-5 h-5" />
                    <span>Lvl {zone.levelRequired}</span>
                </div>
            )}
        </div>
    );
};

const PathView: React.FC<PathViewProps> = ({ path, userProgress, onStartChallenge, onBack }) => {
    const pathZones = ZONES.filter(zone => zone.path === path);

    return (
        <div>
            <button onClick={onBack} className="mb-8 bg-slate-700 hover:bg-slate-600 text-slate-100 font-bold py-2 px-4 rounded-lg transition-colors">
                &larr; Back to Dashboard
            </button>
            <h2 className="text-4xl font-bold mb-2 text-cyan-400">{path}</h2>
            <p className="text-lg text-slate-400 mb-10">Select a zone to begin your training.</p>
            <div className="grid md:grid-cols-2 gap-6">
                {pathZones.map(zone => {
                    const isLocked = userProgress.level < zone.levelRequired;
                    const completedCount = userProgress.completedChallenges[zone.id]?.length || 0;
                    return (
                       <ZoneCard 
                         key={zone.id} 
                         zone={zone} 
                         onSelect={() => onStartChallenge(zone)} 
                         isLocked={isLocked}
                         completedCount={completedCount}
                       />
                    );
                })}
            </div>
        </div>
    );
};

export default PathView;