const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const { GoogleGenerativeAI } = require("@google/generative-ai");

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

app.post("/api/generate-roadmap", async (req, res) => {
  try {
    const { skills, goal } = req.body;
    if (!skills || !goal) return res.status(400).json({ error: "skills and goal are required" });

    const prompt = `
You are an expert learning coach. Create a concise, actionable roadmap in Markdown.

Main skills: ${skills}
Goal: ${goal}

Return:
- Phases (numbered): each with objectives, key topics, practice tasks, estimated time (weeks)
- 6–10 reference links (official docs, reputable tutorials) with titles
- 2–3 project ideas
- Tips for assessment

Keep it practical and skimmable.
    `;

    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const result = await model.generateContent(prompt);
    res.json({ roadmap: result.response.text() });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Gemini request failed" });
  }
});

app.listen(5000, () => console.log("✅ API running at http://localhost:5000"));
