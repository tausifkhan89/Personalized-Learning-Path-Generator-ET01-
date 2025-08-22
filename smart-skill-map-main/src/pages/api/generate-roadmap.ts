import type { NextApiRequest, NextApiResponse } from "next";
import { GoogleGenerativeAI } from "@google/generative-ai";

// Initialize Gemini client
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY as string);

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  try {
    const userData = req.body; // data from Firestore (skills + preferences)

    if (!userData || !userData.skills || !userData.learningGoals) {
      return res.status(400).json({ message: "Invalid user data" });
    }

    const model = genAI.getGenerativeModel({ model: "gemini-pro" });

    // Build the prompt
    const prompt = `
    The user has the following skills: ${userData.skills}.
    They want to learn: ${userData.learningGoals}.
    Generate a personalized step-by-step learning roadmap for them.
    `;

    // Call Gemini API
    const result = await model.generateContent(prompt);
    const text = result.response.text();

    res.status(200).json({ roadmap: text });
  } catch (error: any) {
    console.error("Gemini API error:", error);
    res.status(500).json({ message: "Error generating roadmap", error: error.message });
  }
}
