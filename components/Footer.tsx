import React from 'react';
import { GameState } from '../types';
import { GithubIcon, TwitterIcon, LinkedInIcon } from './icons';

interface FooterProps {
    onNavigate: (state: GameState) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
    return (
        <footer className="bg-slate-900/70 border-t border-slate-700/50 mt-16">
            <div className="container mx-auto px-4 md:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {/* Column 1: Logo & Mission */}
                    <div className="col-span-1 md:col-span-2">
                        <h3 className="text-2xl font-bold text-cyan-400 tracking-wider mb-2">DevQuest</h3>
                        <p className="text-slate-400 text-sm max-w-sm">
                            An adventure in coding. We make learning to code engaging, practical, and fun through a gamified, project-based curriculum.
                        </p>
                    </div>

                    {/* Column 2: Navigation */}
                    <div>
                        <h4 className="font-bold text-slate-100 mb-3">Navigate</h4>
                        <ul className="space-y-2">
                            <li><button onClick={() => onNavigate(GameState.Home)} className="text-slate-400 hover:text-cyan-400 transition-colors text-sm">Home</button></li>
                            <li><button onClick={() => onNavigate(GameState.About)} className="text-slate-400 hover:text-cyan-400 transition-colors text-sm">About</button></li>
                            <li><button onClick={() => onNavigate(GameState.Blog)} className="text-slate-400 hover:text-cyan-400 transition-colors text-sm">Blog</button></li>
                            <li><button onClick={() => onNavigate(GameState.Contact)} className="text-slate-400 hover:text-cyan-400 transition-colors text-sm">Contact</button></li>
                        </ul>
                    </div>
                    
                    {/* Column 3: Legal */}
                     <div>
                        <h4 className="font-bold text-slate-100 mb-3">Legal</h4>
                        <ul className="space-y-2">
                            <li><button onClick={() => onNavigate(GameState.Privacy)} className="text-slate-400 hover:text-cyan-400 transition-colors text-sm">Privacy Policy</button></li>
                            {/*<li><button onClick={() => onNavigate(GameState.Terms)} className="text-slate-400 hover:text-cyan-400 transition-colors text-sm">Terms of Service</button></li>*/}
                        </ul>
                    </div>
                </div>
                
                <div className="mt-12 pt-8 border-t border-slate-700/50 flex flex-col md:flex-row justify-between items-center">
                     <p className="text-slate-500 text-sm order-2 md:order-1 mt-4 md:mt-0">
                        &copy; {new Date().getFullYear()} DevQuest. All Rights Reserved.
                    </p>
                    <div className="flex space-x-4 order-1 md:order-2">
                        <a href="#" className="text-slate-500 hover:text-cyan-400 transition-colors"><TwitterIcon className="w-6 h-6" /></a>
                        {/* FIX: Removed redundant stroke and fill props. They are not part of IconProps and are already defined in the component. */}
                        <a href="#" className="text-slate-500 hover:text-cyan-400 transition-colors"><GithubIcon className="w-6 h-6" /></a>
                        <a href="#" className="text-slate-500 hover:text-cyan-400 transition-colors"><LinkedInIcon className="w-6 h-6" /></a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;