
import React from 'react';

interface LevelUpModalProps {
    level: number;
    onClose: () => void;
}

const LevelUpModal: React.FC<LevelUpModalProps> = ({ level, onClose }) => {
    return (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex justify-center items-center z-50">
            <div className="bg-slate-800 border border-cyan-500 rounded-lg shadow-2xl shadow-cyan-500/30 p-8 m-4 max-w-sm w-full text-center transform transition-all animate-jump-in">
                <h2 className="text-4xl font-bold text-amber-300 drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)]">LEVEL UP!</h2>
                <p className="text-slate-300 mt-2">You have reached</p>
                <p className="text-8xl font-bold my-4 text-cyan-400">{level}</p>
                <p className="text-slate-300">New zones and challenges may now be available. Your power grows!</p>
                <button 
                    onClick={onClose}
                    className="mt-8 w-full bg-cyan-500 text-slate-900 font-bold py-3 px-4 rounded-lg hover:bg-cyan-400 transition-colors"
                >
                    Continue Quest
                </button>
            </div>
        </div>
    );
};

export default LevelUpModal;
