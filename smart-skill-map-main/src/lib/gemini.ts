// src/lib/gemini.ts
import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY);

export const generateRoadmap = async (userData: any) => {
  const model = genAI.getGenerativeModel({ model: "gemini-1.5-pro" });

  const prompt = `
  The user has the following profile:
  - Current skills: ${userData.skills.join(", ")}
  - Wants to learn: ${userData.learningGoals.join(", ")}

  Generate a **step-by-step personalized learning roadmap** 
  tailored to this user. Output in clear sections with timelines.
  `;

  const result = await model.generateContent(prompt);
  return result.response.text();
};