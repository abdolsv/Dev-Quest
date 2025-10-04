import React from 'react';
import { GameState, BlogPost } from '../../types';
import { BLOG_POSTS } from '../../constants';

interface BlogPageProps {
    onNavigate: (state: GameState, post: BlogPost) => void;
}

const BlogCard: React.FC<{ post: BlogPost; onClick: () => void; }> = ({ post, onClick }) => (
    <div onClick={onClick} className="bg-slate-800 rounded-lg overflow-hidden border border-slate-700 hover:border-cyan-400 transition-all cursor-pointer group flex flex-col md:flex-row">
        <img src={post.imageUrl} alt={post.title} className="w-full md:w-1/3 h-48 md:h-auto object-cover" />
        <div className="p-6">
            <p className="text-sm text-slate-400 mb-1">{post.date} &bull; by {post.author}</p>
            <h3 className="text-2xl font-bold text-slate-100 group-hover:text-cyan-400 transition-colors">{post.title}</h3>
            <p className="text-slate-300 mt-2">{post.excerpt}</p>
             <button className="mt-4 font-bold text-cyan-400 group-hover:text-cyan-300">
                Read More &rarr;
            </button>
        </div>
    </div>
);


const BlogPage: React.FC<BlogPageProps> = ({ onNavigate }) => {
    return (
        <div className="max-w-4xl mx-auto py-12">
            <h1 className="text-5xl font-bold text-cyan-400 mb-6 text-center">The DevQuest Chronicle</h1>
            <p className="text-lg text-slate-300 mb-12 text-center">
                Tips, tutorials, and insights from the world of code.
            </p>
            <div className="space-y-8">
                {BLOG_POSTS.map(post => (
                    <BlogCard key={post.slug} post={post} onClick={() => onNavigate(GameState.BlogPost, post)} />
                ))}
            </div>
        </div>
    );
};

export default BlogPage;
