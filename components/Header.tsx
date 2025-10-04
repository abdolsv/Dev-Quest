import React, { useState, useRef, useEffect } from 'react';
import { GameState } from '../types';
import { UserIcon } from './icons';

interface HeaderProps {
    inGame: boolean;
    level: number;
    xp: number;
    xpForNextLevel: number;
    username: string;
    onNavigate: (state: GameState) => void;
    onLogout: () => void;
}

const ProgressBar: React.FC<{ value: number; max: number }> = ({ value, max }) => {
    const percentage = max > 0 ? (value / max) * 100 : 0;
    return (
        <div className="w-full bg-slate-700 rounded-full h-1.5 shadow-inner">
            <div
                className="bg-cyan-400 h-1.5 rounded-full transition-all duration-500 ease-out"
                style={{ width: `${percentage}%` }}
            ></div>
        </div>
    );
};

const Header: React.FC<HeaderProps> = ({ inGame, level, xp, xpForNextLevel, username, onNavigate, onLogout }) => {
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsDropdownOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const handleNavigation = (state: GameState) => {
        onNavigate(state);
        setIsDropdownOpen(false);
    }
    
    const handleLogoutClick = () => {
        onLogout();
        setIsDropdownOpen(false);
    }

    return (
        <header className="bg-slate-900/50 backdrop-blur-sm shadow-lg shadow-cyan-500/10 sticky top-0 z-50">
            <div className="container mx-auto px-4 md:px-8 py-4 flex justify-between items-center">
                <h1 
                    className="text-2xl md:text-3xl font-bold text-cyan-400 tracking-wider cursor-pointer"
                    onClick={() => onNavigate(inGame ? GameState.Dashboard : GameState.Home)}
                >
                    DevQuest
                </h1>
                {inGame ? (
                    <div className="relative" ref={dropdownRef}>
                        <button onClick={() => setIsDropdownOpen(prev => !prev)} className="flex items-center space-x-3 bg-slate-800/50 hover:bg-slate-700/50 p-2 rounded-lg transition-colors">
                           <div className="bg-slate-700 rounded-full p-1">
                             <UserIcon className="w-6 h-6 text-cyan-400" />
                           </div>
                           <div className="text-left">
                                <span className="font-bold text-slate-100 -mb-1 block">{username}</span>
                                <span className="font-bold text-slate-400 text-xs">LVL {level}</span>
                                <ProgressBar value={xp} max={xpForNextLevel} />
                           </div>
                        </button>

                       {isDropdownOpen && (
                         <div className="absolute right-0 mt-2 w-48 bg-slate-800 border border-slate-700 rounded-lg shadow-2xl py-2 animate-fade-in-down">
                            <button onClick={() => handleNavigation(GameState.Profile)} className="w-full text-left px-4 py-2 text-sm text-slate-300 hover:bg-slate-700 hover:text-cyan-400 transition-colors">Profile</button>
                            <button onClick={() => handleNavigation(GameState.Settings)} className="w-full text-left px-4 py-2 text-sm text-slate-300 hover:bg-slate-700 hover:text-cyan-400 transition-colors">Settings</button>
                            <div className="my-1 border-t border-slate-700"></div>
                            <button onClick={handleLogoutClick} className="w-full text-left px-4 py-2 text-sm text-slate-300 hover:bg-slate-700 hover:text-cyan-400 transition-colors">Logout</button>
                         </div>
                       )}
                    </div>
                ) : (
                    <div className="flex items-center space-x-6">
                        <nav className="hidden md:flex items-center space-x-6">
                           <button onClick={() => onNavigate(GameState.Home)} className="text-slate-300 hover:text-cyan-400 transition-colors">Home</button>
                           <button onClick={() => onNavigate(GameState.About)} className="text-slate-300 hover:text-cyan-400 transition-colors">About</button>
                           <button onClick={() => onNavigate(GameState.Blog)} className="text-slate-300 hover:text-cyan-400 transition-colors">Blog</button>
                           <button onClick={() => onNavigate(GameState.Contact)} className="text-slate-300 hover:text-cyan-400 transition-colors">Contact</button>
                        </nav>
                        <button 
                            onClick={() => onNavigate(GameState.Login)}
                            className="bg-cyan-500 text-slate-900 font-bold py-2 px-5 rounded-lg hover:bg-cyan-400 transition-colors"
                        >
                            Login / Register
                        </button>
                    </div>
                )}
            </div>
        </header>
    );
};

export default Header;