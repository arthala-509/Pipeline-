import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export interface OptimizationResult {
  issues: {
    stage: string;
    description: string;
    severity: "low" | "medium" | "high";
  }[];
  suggestions: {
    title: string;
    description: string;
    impact: string;
  }[];
  performanceData: {
    stage: string;
    duration: number;
    resourceUsage: number;
  }[];
  estimatedImprovement: string;
  summary: string;
}

export async function analyzeLogs(logs: string): Promise<OptimizationResult> {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: [
      {
        text: `Analyze the following CI/CD pipeline logs and provide optimization suggestions. 
        Identify slow stages, resource bottlenecks, and dependency delays.
        
        Logs:
        ${logs}`,
      },
    ],
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          issues: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                stage: { type: Type.STRING },
                description: { type: Type.STRING },
                severity: { type: Type.STRING, enum: ["low", "medium", "high"] },
              },
              required: ["stage", "description", "severity"],
            },
          },
          suggestions: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                description: { type: Type.STRING },
                impact: { type: Type.STRING },
              },
              required: ["title", "description", "impact"],
            },
          },
          performanceData: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                stage: { type: Type.STRING },
                duration: { type: Type.NUMBER, description: "Duration in seconds" },
                resourceUsage: { type: Type.NUMBER, description: "Resource usage percentage 0-100" },
              },
              required: ["stage", "duration", "resourceUsage"],
            },
          },
          estimatedImprovement: { type: Type.STRING },
          summary: { type: Type.STRING },
        },
        required: ["issues", "suggestions", "performanceData", "estimatedImprovement", "summary"],
      },
    },
  });

  return JSON.parse(response.text);
}
