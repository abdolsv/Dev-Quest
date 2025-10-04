import { FC } from 'react';

export enum GameState {
    Home = 'HOME',
    Login = 'LOGIN',
    Dashboard = 'DASHBOARD',
    Path = 'PATH',
    Challenge = 'CHALLENGE',
    ProjectView = 'PROJECT_VIEW',
    Profile = 'PROFILE',
    Settings = 'SETTINGS',
    About = 'ABOUT',
    Blog = 'BLOG',
    BlogPost = 'BLOG_POST',
    Contact = 'CONTACT',
    Privacy = 'PRIVACY',
}

export enum Path {
    WebWeaver = 'The Web Weaver Path',
    BackendBrawler = 'The Backend Brawler Path',
    DataDuelist = 'The Data Duelist Path',
}

export interface Zone {
    id: string;
    name: string;
    description: string;
    path: Path;
    levelRequired: number;
    icon: FC<{ className?: string }>;
}

export type Language = 'html' | 'css' | 'javascript' | 'python' | 'go' | 'typescript' | 'sql' | 'php' | 'tailwindcss';

export interface Challenge {
    id: string;
    title: string;
    description: string;
    objective: string;
    starterCode: Partial<Record<Language, string>>;
}

export interface Feedback {
    isCorrect: boolean;
    feedback: string;
    explanation: string;
    correctedCode: string;
}

export interface Project {
    id: string;
    title: string;
    description: string;
    levelRequired: number;
    xp: number;
    icon: FC<{ className?: string }>;
    requirements: string[];
    solution: {
        explanation: string;
        code: Partial<Record<Language, string>>;
    };
}


export interface UserProgress {
    username: string;
    level: number;
    xp: number;
    streak: number;
    bio: string;
    completedChallenges: Record<string, string[]>; // zoneId: challengeId[]
    completedProjects: string[]; // projectId[]
    isGithubLinked: boolean;
    githubUsername: string;
    featuredProjects: GithubRepo[];
}

export interface GithubRepo {
    id: number;
    name: string;
    html_url: string;
    description: string | null;
    language: string | null;
}

export interface BlogPost {
    slug: string;
    title: string;
    excerpt: string;
    imageUrl: string;
    date: string;
    author: string;
}