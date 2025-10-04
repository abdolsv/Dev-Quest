
import { GoogleGenAI, Type } from "@google/genai";
import { Challenge, Feedback, Zone } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const getDifficulty = (level: number): string => {
    if (level <= 2) return 'beginner';
    if (level <= 5) return 'intermediate';
    return 'advanced';
}

export const generateChallenge = async (zone: Zone, userLevel: number): Promise<Challenge> => {
    const difficulty = getDifficulty(userLevel);
    const prompt = `Act as a game master for a coding game called DevQuest. Create a ${difficulty}-level coding challenge related to ${zone.name}. The challenge should have a unique, creative title. Provide a clear description, starter code for the relevant language(s) (e.g., HTML, CSS, JavaScript, Python, Go, TypeScript, SQL, PHP, Tailwind CSS), and a concise objective. Some languages can have empty starter code. The challenge ID should be a unique slug based on the title. Respond ONLY with a JSON object matching the specified schema.`;

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        id: { type: Type.STRING, description: 'A unique slug-style ID for the challenge, e.g., "center-the-dragon-egg".' },
                        title: { type: Type.STRING },
                        description: { type: Type.STRING },
                        starterCode: {
                            type: Type.OBJECT,
                            properties: {
                                html: { type: Type.STRING },
                                css: { type: Type.STRING },
                                javascript: { type: Type.STRING },
                                python: { type: Type.STRING },
                                go: { type: Type.STRING },
                                typescript: { type: Type.STRING },
                                sql: { type: Type.STRING },
                                php: { type: Type.STRING },
                                tailwindcss: { type: Type.STRING }
                            }
                        },
                        objective: { type: Type.STRING }
                    }
                }
            }
        });
        
        // FIX: Add a check for response.text before parsing to avoid trim errors on undefined.
        const jsonText = response.text;
        if (!jsonText) {
            throw new Error("The AI returned an empty response. Please try again.");
        }
        const challengeData = JSON.parse(jsonText.trim());
        return challengeData as Challenge;
    } catch (error) {
        console.error("Error generating challenge:", error);
        if (error instanceof SyntaxError) {
            throw new Error("Failed to parse the challenge from the AI. The response was not valid JSON.");
       }
        throw new Error("Failed to conjure a new challenge. The ancient scripts may be corrupted.");
    }
};

export const evaluateCode = async (challenge: Challenge, userCode: Challenge['starterCode']): Promise<Feedback> => {
    const codeBlocks = Object.entries(userCode)
        .filter(([, code]) => code && code.trim() !== '')
        .map(([lang, code]) => `${lang.toUpperCase()}:\n\`\`\`${lang}\n${code}\n\`\`\``)
        .join('\n\n');

    const prompt = `You are a friendly and encouraging senior developer reviewing code for a learning game.
    The challenge was: "${challenge.title} - ${challenge.objective}".
    Here is the user's solution:
    ${codeBlocks}
    
    Analyze the code. Is it a correct solution to the objective? Provide feedback in JSON format.
    - 'isCorrect': boolean.
    - 'feedback': string. A short, encouraging message. If incorrect, give a gentle hint.
    - 'explanation': string. A clear, concise explanation of the core concept or the reason for the error.
    - 'correctedCode': string. Show the ideal, corrected code for the relevant language.`;

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        isCorrect: { type: Type.BOOLEAN },
                        feedback: { type: Type.STRING },
                        explanation: { type: Type.STRING },
                        correctedCode: { type: Type.STRING }
                    }
                }
            }
        });

        // FIX: Add a check for response.text before parsing to avoid trim errors on undefined.
        const jsonText = response.text;
        if (!jsonText) {
            throw new Error("The AI returned an empty response for feedback. Please try again.");
        }
        const feedbackData = JSON.parse(jsonText.trim());
        return feedbackData as Feedback;
    } catch (error) {
        console.error("Error evaluating code:", error);
        if (error instanceof SyntaxError) {
            throw new Error("Failed to parse the feedback from the AI. The response was not valid JSON.");
       }
        throw new Error("The Oracle is unable to read your code. Please try again.");
    }
};
