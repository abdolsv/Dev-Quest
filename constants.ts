import { Path, Zone, GithubRepo, BlogPost, Project } from './types';
import {
    HtmlIcon,
    CssIcon,
    JsIcon,
    ReactIcon,
    NodeIcon,
    PythonIcon,
    GoIcon,
    TypeScriptIcon,
    SqlIcon,
    PhpIcon,
    TailwindIcon,
    ProjectIcon
} from './components/icons';

export const ZONES: Zone[] = [
    // Web Weaver Path
    { id: 'html', name: 'HTML Foundations', description: 'Craft the skeleton of the web.', path: Path.WebWeaver, levelRequired: 1, icon: HtmlIcon },
    { id: 'css', name: 'CSS Styling', description: 'Bring your websites to life with style.', path: Path.WebWeaver, levelRequired: 2, icon: CssIcon },
    { id: 'tailwindcss', name: 'Tailwind CSS', description: 'Master utility-first CSS for rapid UI development.', path: Path.WebWeaver, levelRequired: 3, icon: TailwindIcon },
    { id: 'javascript', name: 'JavaScript Interactivity', description: 'Add dynamic behavior to your pages.', path: Path.WebWeaver, levelRequired: 4, icon: JsIcon },
    { id: 'typescript', name: 'TypeScript', description: 'Add static typing to JavaScript to improve scalability.', path: Path.WebWeaver, levelRequired: 5, icon: TypeScriptIcon },
    { id: 'react', name: 'React Framework', description: 'Build powerful single-page applications.', path: Path.WebWeaver, levelRequired: 6, icon: ReactIcon },
    
    // Backend Brawler Path
    { id: 'node', name: 'Node.js & Express', description: 'Run JavaScript on the server-side.', path: Path.BackendBrawler, levelRequired: 5, icon: NodeIcon },
    { id: 'python', name: 'Python & Flask', description: 'Build web backends with Python.', path: Path.BackendBrawler, levelRequired: 5, icon: PythonIcon },
    { id: 'php', name: 'PHP Basics', description: 'Learn the language that powers much of the web.', path: Path.BackendBrawler, levelRequired: 5, icon: PhpIcon },
    { id: 'go', name: 'Go Fundamentals', description: 'Explore high-performance backend development.', path: Path.BackendBrawler, levelRequired: 8, icon: GoIcon },

    // Data Duelist Path
    { id: 'sql', name: 'SQL Basics', description: 'Query and manage relational databases.', path: Path.DataDuelist, levelRequired: 4, icon: SqlIcon },
];

export const PROJECTS: Project[] = [
    {
        id: 'portfolio-page',
        title: 'Personal Portfolio Page',
        description: 'Build a fully responsive personal portfolio to showcase your skills and projects.',
        levelRequired: 4,
        xp: 500,
        icon: ProjectIcon,
        requirements: [
            'A header with navigation links.',
            'An "About Me" section.',
            'A section to display your projects.',
            'A contact form (can be non-functional).',
            'Must be responsive and look good on mobile devices.'
        ],
        solution: {
            explanation: 'This solution uses semantic HTML for structure, CSS Flexbox for layout, and a media query to handle mobile responsiveness. The JavaScript adds a simple "typewriter" effect to the header for a dynamic touch.',
            code: {
                html: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My Portfolio</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <header>
        <nav>
            <a href="#about">About</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
        </nav>
    </header>
    <main>
        <section id="hero">
            <h1>Hi, I'm <span id="name">Your Name</span></h1>
            <p>A passionate web weaver.</p>
        </section>
        <!-- Other sections here -->
    </main>
</body>
</html>`,
                css: `body { font-family: sans-serif; }
header { display: flex; justify-content: flex-end; padding: 1rem; }
nav a { margin-left: 1rem; }
#hero { min-height: 40vh; display: flex; flex-direction: column; justify-content: center; align-items: center; }
/* More styles for other sections */
@media (max-width: 600px) {
    header { justify-content: center; }
}`,
                javascript: `document.addEventListener('DOMContentLoaded', () => {
    const nameEl = document.getElementById('name');
    const text = nameEl.textContent;
    nameEl.textContent = '';
    let i = 0;
    function typeWriter() {
        if (i < text.length) {
            nameEl.textContent += text.charAt(i);
            i++;
            setTimeout(typeWriter, 150);
        }
    }
    typeWriter();
});`
            }
        }
    },
    {
        id: 'interactive-quiz',
        title: 'Interactive Quiz App',
        description: 'Create a multiple-choice quiz application with JavaScript logic.',
        levelRequired: 6,
        xp: 750,
        icon: ProjectIcon,
        requirements: [
            'Display one question at a time.',
            'Allow the user to select an answer.',
            'Provide immediate feedback on whether the answer was correct or not.',
            'Show the final score at the end of the quiz.',
            'Include at least 5 questions.'
        ],
        solution: {
            explanation: 'This solution uses an array of question objects. Functions handle displaying questions, checking answers, and updating the score. The UI is manipulated directly via the DOM.',
            code: {
                html: `<div id="quiz-container">
    <h2 id="question"></h2>
    <div id="answers"></div>
    <button id="next-btn">Next</button>
    <p id="score"></p>
</div>`,
                css: `#answers button { display: block; width: 100%; margin: 0.5rem 0; }
.correct { background-color: #2f9e44; }
.incorrect { background-color: #d9480f; }`,
                javascript: `const questions = [/* Array of question objects */];
let currentQuestionIndex = 0;
let score = 0;
// Functions to start quiz, show question, select answer...`
            }
        }
    }
];


export const MOCK_GITHUB_REPOS: GithubRepo[] = [
    { id: 1, name: 'portfolio-website', html_url: '#', description: 'My personal portfolio website built with React and Tailwind CSS.', language: 'TypeScript' },
    { id: 2, name: 'devquest-clone', html_url: '#', description: 'A clone of the DevQuest platform for learning purposes.', language: 'TypeScript' },
    { id: 3, name: 'data-analysis-project', html_url: '#', description: 'Analyzing public datasets with Python and Pandas.', language: 'Python' },
    { id: 4, name: 'go-rest-api', html_url: '#', description: 'A simple REST API built with Go and Gin.', language: 'Go' },
];

export const BLOG_POSTS: BlogPost[] = [
    {
        slug: 'mastering-css-flexbox',
        title: 'A Deep Dive into Mastering CSS Flexbox',
        excerpt: 'Unlock the power of Flexbox to create complex, responsive layouts with ease. This guide covers everything you need to know.',
        imageUrl: 'https://picsum.photos/seed/flexbox/600/400',
        date: 'July 26, 2024',
        author: 'Alex Doe',
    },
    {
        slug: 'javascript-async-await',
        title: 'Understanding Async/Await in JavaScript',
        excerpt: 'Demystify asynchronous JavaScript. Learn how async/await makes handling promises cleaner and more readable.',
        imageUrl: 'https://picsum.photos/seed/async/600/400',
        date: 'July 20, 2024',
        author: 'Jane Smith',
    },
    {
        slug: 'getting-started-with-react',
        title: 'Your First Week with React',
        excerpt: 'A beginner-friendly roadmap to learning React. We cover components, state, props, and everything you need to get started.',
        imageUrl: 'https://picsum.photos/seed/react/600/400',
        date: 'July 15, 2024',
        author: 'Chris Johnson',
    },
];

export const XP_PER_CHALLENGE = 100;
export const calculateXpForNextLevel = (level: number) => 50 * level * level + 50 * level;