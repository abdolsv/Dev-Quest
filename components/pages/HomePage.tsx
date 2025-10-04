import React from 'react';
import { GameState, BlogPost } from '../../types';
import { BLOG_POSTS } from '../../constants';
import { CheckCircleIcon, JsIcon, ReactIcon } from '../icons';

interface HomePageProps {
    onNavigate: (state: GameState, post?: BlogPost) => void;
}

const FeatureCard: React.FC<{ icon: React.ReactNode; title: string; children: React.ReactNode }> = ({ icon, title, children }) => (
    <div className="bg-slate-800/50 p-6 rounded-lg border border-slate-700">
        <div className="flex items-center space-x-4 mb-3">
            {icon}
            <h3 className="text-xl font-bold text-slate-100">{title}</h3>
        </div>
        <p className="text-slate-400">{children}</p>
    </div>
);

const TestimonialCard: React.FC<{ quote: string; author: string; role: string; }> = ({ quote, author, role }) => (
    <div className="bg-slate-800 p-6 rounded-lg border border-slate-700">
        <p className="text-slate-300 italic">"{quote}"</p>
        <p className="mt-4 font-bold text-cyan-400 text-right">- {author}</p>
        <p className="text-sm text-slate-400 text-right">{role}</p>
    </div>
);

const BlogCard: React.FC<{ post: BlogPost; onClick: () => void; }> = ({ post, onClick }) => (
    <div onClick={onClick} className="bg-slate-800 rounded-lg overflow-hidden border border-slate-700 hover:border-cyan-400 transition-all cursor-pointer group">
        <img src={post.imageUrl} alt={post.title} className="w-full h-40 object-cover" />
        <div className="p-4">
            <h3 className="text-lg font-bold text-slate-100 group-hover:text-cyan-400 transition-colors">{post.title}</h3>
            <p className="text-sm text-slate-400 mt-2">{post.excerpt}</p>
        </div>
    </div>
);


const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
    return (
        <div className="flex flex-col items-center space-y-24 py-12">
             {/* Hero Section */}
            <section className="text-center">
                <h1 className="text-5xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-amber-300 mb-4">
                    Level Up Your Coding Skills
                </h1>
                <p className="text-lg md:text-xl text-slate-300 max-w-3xl mx-auto mb-8">
                    Welcome to DevQuest, the ultimate gamified learning adventure. Tackle challenges, build real projects, and forge your path to becoming a master developer.
                </p>
                <button 
                    onClick={() => onNavigate(GameState.Login)}
                    className="px-8 py-4 bg-cyan-500 text-slate-900 font-bold rounded-lg hover:bg-cyan-400 transition-all duration-300 transform hover:scale-105 shadow-lg shadow-cyan-500/30"
                >
                    Start Your Quest
                </button>
            </section>
            
            {/* Image Gallery */}
            <section className="w-full max-w-6xl">
                 <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                     <img src="https://picsum.photos/seed/ui1/600/400" alt="DevQuest UI Screenshot 1" className="rounded-lg shadow-lg border-2 border-slate-700"/>
                     <img src="https://picsum.photos/seed/ui2/600/400" alt="DevQuest UI Screenshot 2" className="rounded-lg shadow-lg border-2 border-slate-700 md:mt-8"/>
                     <img src="https://picsum.photos/seed/ui3/600/400" alt="DevQuest UI Screenshot 3" className="rounded-lg shadow-lg border-2 border-slate-700"/>
                 </div>
            </section>

            {/* Features Section */}
            <section className="w-full max-w-6xl">
                 <h2 className="text-4xl font-bold text-center mb-12">Why DevQuest?</h2>
                 <div className="grid md:grid-cols-3 gap-8">
                    <FeatureCard icon={<JsIcon className="w-8 h-8 text-amber-300" />} title="Learn by Doing">
                        Forget boring tutorials. Solve interactive coding challenges and get instant feedback to learn concepts fast.
                    </FeatureCard>
                    <FeatureCard icon={<ReactIcon className="w-8 h-8 text-cyan-400" />} title="Build Real Projects">
                        Apply your skills by building portfolio-worthy projects, from simple web pages to complex applications.
                    </FeatureCard>
                    <FeatureCard icon={<CheckCircleIcon className="w-8 h-8 text-green-400" />} title="Earn Rewards">
                        Gain XP, level up your profile, and earn badges. Showcase your accomplishments and track your progress.
                    </FeatureCard>
                 </div>
            </section>
            
            {/* Testimonials */}
            <section className="w-full max-w-6xl">
                 <h2 className="text-4xl font-bold text-center mb-12">Join a Growing Community</h2>
                <div className="grid md:grid-cols-2 gap-8">
                    <TestimonialCard 
                        quote="I tried learning to code so many times, but nothing stuck. DevQuest's game-like approach finally made it click for me. I'm now a junior developer!"
                        author="Sarah L."
                        role="DevQuest Graduate"
                    />
                    <TestimonialCard 
                        quote="The instant feedback in the code editor is a game-changer. I learned concepts twice as fast because I could immediately see and fix my mistakes."
                        author="Mike P."
                        role="Current Player"
                    />
                </div>
            </section>
            
             {/* From the Blog */}
            <section className="w-full max-w-6xl">
                 <h2 className="text-4xl font-bold text-center mb-12">Latest From The Blog</h2>
                <div className="grid md:grid-cols-3 gap-8">
                   {BLOG_POSTS.slice(0, 3).map(post => (
                       <BlogCard key={post.slug} post={post} onClick={() => onNavigate(GameState.BlogPost, post)} />
                   ))}
                </div>
                 <div className="text-center mt-8">
                     <button onClick={() => onNavigate(GameState.Blog)} className="text-cyan-400 font-semibold hover:text-cyan-300">
                        View All Posts &rarr;
                    </button>
                 </div>
            </section>
        </div>
    )
}

export default HomePage;