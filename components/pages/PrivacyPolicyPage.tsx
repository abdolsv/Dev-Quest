import React from 'react';

const PrivacyPolicyPage: React.FC = () => {
    return (
        <div className="max-w-4xl mx-auto py-12">
            <h1 className="text-5xl font-bold text-cyan-400 mb-6">Privacy Policy</h1>
            <div className="prose prose-invert prose-lg text-slate-300 space-y-6">
                <p><em>Last Updated: {new Date().toLocaleDateString()}</em></p>
                <p>
                    Your privacy is important to us. This Privacy Policy explains how DevQuest ("we", "us", or "our") collects, uses, and discloses information about you when you use our website and services.
                </p>

                <h2 className="text-2xl font-bold text-cyan-300">1. Information We Collect</h2>
                <p>
                    We collect information you provide directly to us, such as when you create an account, update your profile, or communicate with us. This may include your name, email address, and any other information you choose to provide. We also collect learning progress data, including completed challenges, XP, and level.
                </p>

                <h2 className="text-2xl font-bold text-cyan-300">2. How We Use Information</h2>
                <p>
                    We use the information we collect to:
                </p>
                <ul>
                    <li>Provide, maintain, and improve our services;</li>
                    <li>Personalize your learning experience;</li>
                    <li>Communicate with you about products, services, and events;</li>
                    <li>Monitor and analyze trends, usage, and activities in connection with our services.</li>
                </ul>

                <h2 className="text-2xl font-bold text-cyan-300">3. Information Sharing</h2>
                <p>
                    We do not share your personal information with third parties except as described in this Privacy Policy or with your consent. We may share information with vendors, consultants, and other service providers who need access to such information to carry out work on our behalf.
                </p>
                 <h2 className="text-2xl font-bold text-cyan-300">4. Data Storage</h2>
                <p>
                    Your progress data is stored locally in your browser's localStorage. This means your data stays on your device and is not transmitted to our servers unless you are logged into an account (feature coming soon).
                </p>

                <h2 className="text-2xl font-bold text-cyan-300">5. Your Choices</h2>
                <p>
                    You may update, correct, or delete information about you at any time by logging into your account or contacting us. You can clear your localStorage to delete your local progress data.
                </p>

                <h2 className="text-2xl font-bold text-cyan-300">Contact Us</h2>
                <p>
                    If you have any questions about this Privacy Policy, please contact us at <a href="mailto:privacy@devquest.com" className="text-amber-300">privacy@devquest.com</a>.
                </p>
            </div>
        </div>
    );
};

export default PrivacyPolicyPage;