
import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResult } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

const ANALYSIS_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    topics: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          topic_name: {
            type: Type.STRING,
            description: 'The main name of the academic topic.',
          },
          subtopics: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: 'Specific subtopics or key points within the main topic.',
          },
          difficulty: {
            type: Type.STRING,
            description: 'Assessed difficulty level: Easy, Medium, or Hard.',
          },
          importance_score: {
            type: Type.NUMBER,
            description: 'Relevance/importance for an exam on a scale of 1-5.',
          },
        },
        required: ['topic_name', 'subtopics', 'difficulty', 'importance_score'],
      },
    },
  },
  required: ['topics'],
};

export async function analyzeStudyMaterial(text: string): Promise<AnalysisResult> {
  const model = "gemini-3-flash-preview";
  
  const prompt = `
    SYSTEM ROLE:
    You are an expert academic tutor and curriculum analyst.

    TASK:
    Analyze the provided study material and extract structured learning information.

    INSTRUCTIONS:
    1. Identify all main topics explicitly or implicitly covered.
    2. For each main topic, list relevant subtopics.
    3. Assign a difficulty level to each main topic: Easy, Medium, or Hard.
    4. Assign an importance score (1–5) based on how likely the topic is to appear in an exam.
    5. Base all outputs strictly on the given material. Do not invent topics.

    STUDY MATERIAL:
    ${text}
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: ANALYSIS_SCHEMA,
      },
    });

    if (!response.text) {
      throw new Error("No response text from Gemini");
    }

    return JSON.parse(response.text) as AnalysisResult;
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    throw error;
  }
}
