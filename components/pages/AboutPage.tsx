import React from 'react';

const AboutPage: React.FC = () => {
    return (
        <div className="max-w-4xl mx-auto py-12">
            <h1 className="text-5xl font-bold text-cyan-400 mb-6">About DevQuest</h1>
            <div className="prose prose-invert prose-lg text-slate-300 space-y-6">
                <p>
                    DevQuest was born from a simple idea: learning to code should be an adventure, not a chore. We believe that the best way to learn is by doing, and the best way to stay motivated is by making the process fun and rewarding.
                </p>
                <p>
                    Our platform is a gamified SaaS learning environment designed to take absolute beginners and guide them through a comprehensive curriculum, from the first line of HTML to deploying complex, real-world applications. We've replaced dry, theoretical lessons with bite-sized, interactive missions and quests that build on each other.
                </p>
                <h2 className="text-3xl font-bold text-cyan-300">Our Mission</h2>
                <p>
                    Our mission is to empower the next generation of developers with the skills, confidence, and portfolio to succeed in the tech industry. We aim to make high-quality tech education accessible, engaging, and effective for everyone, regardless of their background.
                </p>
                <h2 className="text-3xl font-bold text-cyan-300">The Game Loop</h2>
                <p>
                    Everything in DevQuest is built around a core game loop designed to keep you engaged:
                </p>
                <ul>
                    <li><strong>Missions & Quests:</strong> Tackle small challenges to learn new concepts.</li>
                    <li><strong>Earn XP & Level Up:</strong> See your progress tangibly as you gain experience and unlock new, more advanced zones.</li>
                    <li><strong>Build Real Projects:</strong> Complete quests by building portfolio-ready projects that showcase your abilities.</li>
                    <li><strong>Earn Badges & Certificates:</strong> Gain verifiable credentials to prove your skills to potential employers.</li>
                </ul>
                <p>
                    Join us on this quest and start your journey to becoming a coding master!
                </p>
            </div>
        </div>
    );
};

export default AboutPage;