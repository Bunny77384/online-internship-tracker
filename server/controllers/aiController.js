const { GoogleGenerativeAI } = require("@google/generative-ai");

// Initialize Gemini if API Key exists
let genAI = null;
let model = null;
if (process.env.GEMINI_API_KEY) {
    genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    model = genAI.getGenerativeModel({ model: "gemini-pro"});
}

// Fallback responses for better "Mock" chat
const mockResponses = [
    { keywords: ['hello', 'hi', 'hey'], response: "Hop hop! Hello there! 🥕 I'm Bunny. Ask me anything about internships, interviews, or even a joke!" },
    { keywords: ['resume', 'cv'], response: "Your resume is your ticket! 📄 Keep it concise (1 page), focus on impact/metrics, and tailor it to the job description." },
    { keywords: ['interview', 'tips'], response: "For interviews: 1. Research the company. 2. Practice STAR method answers. 3. Dress sharply! 👔 You got this!" },
    { keywords: ['ghost', 'response'], response: "Being ghosted hurts! 👻 If it's been 2 weeks, send a polite follow-up. If 30+ days, it's likely a no. Keep hopping forward!" },
    { keywords: ['status', 'application'], response: "Check your dashboard for the latest status. 📊 keeping track is the first step to success." },
    { keywords: ['joke', 'funny'], response: "Why did the developer go broke? Because he used up all his cache! 🐰😂" },
    { keywords: ['thank', 'thanks'], response: "You're welcome! Happy to help. 🥕" },
    { keywords: ['bye', 'goodbye'], response: "See you later! Good luck with the hunt! 👋" }
];

const getMockResponse = (msg) => {
    const lowerMsg = msg.toLowerCase();
    const match = mockResponses.find(r => r.keywords.some(k => lowerMsg.includes(k)));
    return match ? match.response : "I'm currently in 'Offline Mode' (no API Key), so I can only answer basic questions 🥕. \n\nTo enable my full brain, add a 'GEMINI_API_KEY' to the .env file!";
};

// @desc    Chat with Bunny (Gemini or Smart Mock)
// @route   POST /api/ai/bunny-chat
// @access  Private
const bunnyChat = async (req, res) => {
    const { message } = req.body;

    try {
        let reply = "";

        if (model) {
            // real AI mode
            const prompt = `You are a helpful, friendly, and encouraging internship career assistant named "Bunny". 
                            You love carrots and using rabbit emojis 🐰. 
                            Keep your answers concise (under 50 words usually) and helpful for students applying to tech internships.
                            
                            User: ${message}`;
            
            const result = await model.generateContent(prompt);
            const response = await result.response;
            reply = response.text();
        } else {
            // mock mode
            // Remove the artificial delay to prevent "hanging" feeling
            reply = getMockResponse(message);
        }

        res.json({ reply });

    } catch (error) {
        console.error("AI Error:", error);
        res.status(500).json({ reply: "My brain froze! 🥶 Try again in a bit." });
    }
};

// Keep the mock prediction/analysis for now as they are specialized
const predictSuccess = async (req, res) => {
    const score = Math.floor(Math.random() * (95 - 60 + 1) + 60);
    res.json({
        successProbability: score,
        factors: [
            { name: "Resume Keyword Match", impact: "High" },
            { name: "Application Early Bird", impact: "Medium" }
        ],
        message: score > 80 ? "Great chance! Prepare for interview." : "Good shot, but polish your cover letter."
    });
};

const analyzeResume = async (req, res) => {
    res.json({
        skills: ["React", "Node.js", "MongoDB", "JavaScript"],
        missingSkills: ["TypeScript", "Docker"],
        formatScore: 85,
        rating: "Strong"
    });
};

module.exports = {
    predictSuccess,
    analyzeResume,
    bunnyChat
};
