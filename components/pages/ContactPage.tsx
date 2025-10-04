import React from 'react';

const ContactPage: React.FC = () => {
    return (
        <div className="max-w-4xl mx-auto py-12">
            <h1 className="text-5xl font-bold text-cyan-400 mb-6">Contact Us</h1>
            <div className="prose prose-invert prose-lg text-slate-300 space-y-6">
                <p>
                    Have a question, feedback, or need support? We'd love to hear from you. Reach out to us through any of the methods below.
                </p>

                <div className="bg-slate-800/50 p-6 rounded-lg border border-slate-700">
                    <h2 className="text-2xl font-bold text-cyan-300">General Inquiries</h2>
                    <p>For general questions about DevQuest, partnerships, or media inquiries, please email us at:</p>
                    <a href="mailto:hello@devquest.com" className="text-amber-300 hover:text-amber-200">hello@devquest.com</a>
                </div>

                <div className="bg-slate-800/50 p-6 rounded-lg border border-slate-700">
                    <h2 className="text-2xl font-bold text-cyan-300">Technical Support</h2>
                    <p>If you're experiencing a technical issue or need help with a challenge, our support team is ready to assist. Email us at:</p>
                    <a href="mailto:support@devquest.com" className="text-amber-300 hover:text-amber-200">support@devquest.com</a>
                </div>
                 <div className="bg-slate-800/50 p-6 rounded-lg border border-slate-700">
                    <h2 className="text-2xl font-bold text-cyan-300">Business & Schools</h2>
                    <p>Interested in DevQuest for your team, school, or organization? Contact our sales team to learn more about our enterprise solutions.</p>
                    <a href="mailto:sales@devquest.com" className="text-amber-300 hover:text-amber-200">sales@devquest.com</a>
                </div>
            </div>
        </div>
    );
};

export default ContactPage;