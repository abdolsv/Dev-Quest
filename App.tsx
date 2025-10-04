import React, { useState, useEffect, useCallback } from 'react';
import { GameState, Path, Zone, UserProgress, GithubRepo, BlogPost, Project } from './types';
import { XP_PER_CHALLENGE, calculateXpForNextLevel } from './constants';

import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './components/pages/HomePage';
import LoginPage from './components/pages/LoginPage';
import Dashboard from './components/Dashboard';
import PathView from './components/PathView';
import ChallengeView from './components/ChallengeView';
import ProjectView from './components/ProjectView';
import LevelUpModal from './components/LevelUpModal';
import ProfilePage from './components/pages/ProfilePage';
import SettingsPage from './components/pages/SettingsPage';
import AboutPage from './components/pages/AboutPage';
import BlogPage from './components/pages/BlogPage';
import BlogPostPage from './components/pages/BlogPostPage';
import ContactPage from './components/pages/ContactPage';
import PrivacyPolicyPage from './components/pages/PrivacyPolicyPage';

const INITIAL_USER_PROGRESS: UserProgress = {
    username: 'Code-Apprentice',
    level: 1,
    xp: 0,
    streak: 1,
    bio: 'On a quest to master the digital arts!',
    completedChallenges: {},
    completedProjects: [],
    isGithubLinked: false,
    githubUsername: '',
    featuredProjects: [],
};

const App: React.FC = () => {
    const [gameState, setGameState] = useState<GameState>(GameState.Home);
    const [userProgress, setUserProgress] = useState<UserProgress>(INITIAL_USER_PROGRESS);
    const [selectedPath, setSelectedPath] = useState<Path | null>(null);
    const [selectedZone, setSelectedZone] = useState<Zone | null>(null);
    const [selectedProject, setSelectedProject] = useState<Project | null>(null);
    const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
    const [showLevelUpModal, setShowLevelUpModal] = useState(false);
    const [lastLevel, setLastLevel] = useState(userProgress.level);

    useEffect(() => {
        try {
            const savedProgress = localStorage.getItem('devquest_progress');
            if (savedProgress) {
                setUserProgress(JSON.parse(savedProgress));
            } else {
                 setUserProgress(INITIAL_USER_PROGRESS);
            }
        } catch (error) {
            console.error("Failed to load progress from localStorage", error);
            setUserProgress(INITIAL_USER_PROGRESS);
        }
    }, []);

    useEffect(() => {
        try {
            localStorage.setItem('devquest_progress', JSON.stringify(userProgress));
        } catch (error) {
            console.error("Failed to save progress to localStorage", error);
        }
    }, [userProgress]);
    
    useEffect(() => {
        if (userProgress.level > lastLevel) {
            setShowLevelUpModal(true);
            setLastLevel(userProgress.level);
        }
    }, [userProgress.level, lastLevel]);

    const handleNavigate = (state: GameState, post?: BlogPost) => {
        setGameState(state);
        if (state === GameState.Dashboard) {
            setSelectedPath(null);
            setSelectedZone(null);
            setSelectedProject(null);
        }
        if (state === GameState.BlogPost && post) {
            setSelectedPost(post);
        }
    };

    const handleLogin = () => {
        handleNavigate(GameState.Dashboard);
    };
    
    const handleLogout = () => {
        // For now, just reset to home. Later would clear auth tokens.
        handleNavigate(GameState.Home);
    };

    const handleSelectPath = (path: Path) => {
        setSelectedPath(path);
        setGameState(GameState.Path);
    };

    const handleSelectProject = (project: Project) => {
        setSelectedProject(project);
        setGameState(GameState.ProjectView);
    };

    const handleStartChallenge = (zone: Zone) => {
        setSelectedZone(zone);
        setGameState(GameState.Challenge);
    };

    const handleBackToDashboard = () => {
        setSelectedPath(null);
        setSelectedProject(null);
        setGameState(GameState.Dashboard);
    };

    const handleBackToZones = () => {
        setSelectedZone(null);
        setGameState(GameState.Path);
    };

    const gainXp = (amount: number) => {
        setUserProgress(prev => {
            const newXp = prev.xp + amount;
            let newLevel = prev.level;
            let xpForNext = calculateXpForNextLevel(newLevel);

            while (newXp >= xpForNext) {
                newLevel++;
                xpForNext = calculateXpForNextLevel(newLevel);
            }
            
            return {
                ...prev,
                xp: newXp,
                level: newLevel,
            };
        });
    }

    const handleChallengeComplete = (challengeId: string) => {
        if (!selectedZone) return;

        setUserProgress(prev => {
            const newCompleted = { ...prev.completedChallenges };
            const zoneChallenges = newCompleted[selectedZone.id] || [];
            if (!zoneChallenges.includes(challengeId)) {
                newCompleted[selectedZone.id] = [...zoneChallenges, challengeId];
                 gainXp(XP_PER_CHALLENGE);
                 return { ...prev, completedChallenges: newCompleted };
            }
            return prev;
        });
        
        handleBackToZones();
    };

    const handleCompleteProject = (project: Project) => {
         setUserProgress(prev => {
            if (!prev.completedProjects.includes(project.id)) {
                gainXp(project.xp);
                return { ...prev, completedProjects: [...prev.completedProjects, project.id] };
            }
            return prev;
         });
    };

    const handleUpdateProfile = useCallback((newProfile: { username: string; bio: string; githubUsername: string }) => {
        setUserProgress(prev => ({ ...prev, ...newProfile }));
    }, []);

    const handleLinkGithub = useCallback(() => {
        if (userProgress.githubUsername) {
            setUserProgress(prev => ({ ...prev, isGithubLinked: true }));
        }
    }, [userProgress.githubUsername]);

    const handleToggleFeaturedProject = useCallback((repo: GithubRepo) => {
        setUserProgress(prev => {
            const isFeatured = prev.featuredProjects.some(p => p.id === repo.id);
            if (isFeatured) {
                return { ...prev, featuredProjects: prev.featuredProjects.filter(p => p.id !== repo.id) };
            }
            return { ...prev, featuredProjects: [...prev.featuredProjects, repo] };
        });
    }, []);

    const renderContent = () => {
        switch (gameState) {
            case GameState.Home:
                return <HomePage onNavigate={handleNavigate} />;
            case GameState.Login:
                return <LoginPage onBack={() => handleNavigate(GameState.Home)} onLogin={handleLogin} />;
            case GameState.Dashboard:
                return <Dashboard userProgress={userProgress} onSelectPath={handleSelectPath} onSelectProject={handleSelectProject} />;
            case GameState.Path:
                if (!selectedPath) {
                    handleNavigate(GameState.Dashboard);
                    return null;
                }
                return <PathView path={selectedPath} userProgress={userProgress} onStartChallenge={handleStartChallenge} onBack={handleBackToDashboard} />;
            case GameState.Challenge:
                if (!selectedZone) {
                    handleNavigate(GameState.Dashboard);
                    return null;
                }
                return <ChallengeView zone={selectedZone} userLevel={userProgress.level} onComplete={handleChallengeComplete} onBack={handleBackToZones} />;
            case GameState.ProjectView:
                 if (!selectedProject) {
                    handleNavigate(GameState.Dashboard);
                    return null;
                 }
                 return <ProjectView project={selectedProject} userProgress={userProgress} onCompleteProject={handleCompleteProject} onBack={handleBackToDashboard} />;
            case GameState.Profile:
                return <ProfilePage userProgress={userProgress} onToggleFeaturedProject={handleToggleFeaturedProject} onBack={() => handleNavigate(GameState.Dashboard)} />;
            case GameState.Settings:
                return <SettingsPage userProgress={userProgress} onUpdateProfile={handleUpdateProfile} onLinkGithub={handleLinkGithub} onBack={() => handleNavigate(GameState.Dashboard)} />;
            case GameState.About:
                return <AboutPage />;
             case GameState.Blog:
                return <BlogPage onNavigate={handleNavigate} />;
            case GameState.BlogPost:
                return <BlogPostPage post={selectedPost} onBack={() => handleNavigate(GameState.Blog)} />;
            case GameState.Contact:
                return <ContactPage />;
            case GameState.Privacy:
                return <PrivacyPolicyPage />;
            default:
                return <HomePage onNavigate={handleNavigate} />;
        }
    };
    
    const xpForNextLevel = calculateXpForNextLevel(userProgress.level);
    const currentLevelXpBase = calculateXpForNextLevel(userProgress.level - 1);
    const xpInCurrentLevel = userProgress.xp - currentLevelXpBase;
    const xpNeededForNextLevel = xpForNextLevel - currentLevelXpBase;
    
    const inGame = ![GameState.Home, GameState.Login, GameState.About, GameState.Blog, GameState.BlogPost, GameState.Contact, GameState.Privacy].includes(gameState);

    return (
        <div className="bg-slate-900 text-slate-200 min-h-screen font-sans">
            <Header 
                inGame={inGame}
                level={userProgress.level}
                xp={xpInCurrentLevel}
                xpForNextLevel={xpNeededForNextLevel}
                username={userProgress.username}
                onNavigate={handleNavigate}
                onLogout={handleLogout}
            />
            <main className="container mx-auto px-4 md:px-8 py-8">
                {renderContent()}
            </main>
            {showLevelUpModal && <LevelUpModal level={userProgress.level} onClose={() => setShowLevelUpModal(false)} />}
            <Footer onNavigate={handleNavigate} />
        </div>
    );
};

export default App;