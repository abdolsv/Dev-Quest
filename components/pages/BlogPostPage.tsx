import React from 'react';
import { BlogPost } from '../../types';

interface BlogPostPageProps {
    post: BlogPost | null;
    onBack: () => void;
}

const BlogPostPage: React.FC<BlogPostPageProps> = ({ post, onBack }) => {
    if (!post) {
        return (
            <div className="max-w-4xl mx-auto py-12 text-center">
                <p>Post not found.</p>
                <button onClick={onBack} className="mt-4 bg-slate-700 hover:bg-slate-600 text-slate-100 font-bold py-2 px-4 rounded-lg transition-colors">
                    &larr; Back to Blog
                </button>
            </div>
        )
    }

    return (
        <div className="max-w-4xl mx-auto py-12">
            <button onClick={onBack} className="mb-8 bg-slate-700 hover:bg-slate-600 text-slate-100 font-bold py-2 px-4 rounded-lg transition-colors">
                &larr; Back to Blog
            </button>
            <article>
                <img src={post.imageUrl} alt={post.title} className="w-full h-64 object-cover rounded-lg mb-6" />
                <h1 className="text-5xl font-bold text-cyan-400 mb-4">{post.title}</h1>
                <p className="text-slate-400 mb-8">{post.date} by {post.author}</p>
                
                <div className="prose prose-invert prose-lg text-slate-300 space-y-6">
                    <p>{post.excerpt}</p>
                    <p>
                        This is a placeholder for the full blog post content. In a real application, this would be fetched from a CMS and rendered as markdown.
                    </p>
                    <p>
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed non risus. Suspendisse lectus tortor, dignissim sit amet, adipiscing nec, ultricies sed, dolor. Cras elementum ultrices diam. Maecenas ligula massa, varius a, semper congue, euismod non, mi. Proin porttitor, orci nec nonummy molestie, enim est eleifend mi, non fermentum diam nisl sit amet erat. Duis semper. Duis arcu massa, scelerisque vitae, consequat in, pretium a, enim. Pellentesque congue.
                    </p>
                    <pre><code className="language-js">{`function helloWorld() {\n  console.log("Hello, DevQuest!");\n}`}</code></pre>
                    <p>
                        Donec nec justo eget felis facilisis fermentum. Aliquam porttitor mauris sit amet orci. Aenean dignissim pellentesque felis.
                    </p>
                </div>
            </article>
        </div>
    );
};

export default BlogPostPage;
