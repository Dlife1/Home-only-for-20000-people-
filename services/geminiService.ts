import { GoogleGenAI, Type, Schema } from "@google/genai";
import { SmartAnalysisResult, UserRole } from "../types";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

const analysisSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    suggestedRole: {
      type: Type.STRING,
      enum: [
        UserRole.ARTIST,
        UserRole.INVESTOR,
        UserRole.COMMUNITY,
        UserRole.DEVELOPER,
        UserRole.UNSPECIFIED
      ],
      description: "The most likely role of the user based on their bio."
    },
    summary: {
      type: Type.STRING,
      description: "A concise professional summary of the user's input suitable for a database record."
    },
    riskAssessment: {
      type: Type.STRING,
      description: "A brief assessment of alignment with the Gresham Protocol (Low/Medium/High risk)."
    },
    extractedEntities: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "Key technologies, instruments, or financial terms mentioned."
    }
  },
  required: ["suggestedRole", "summary", "riskAssessment", "extractedEntities"]
};

export const analyzeIntakeInput = async (inputText: string): Promise<SmartAnalysisResult> => {
  if (!apiKey) {
    console.warn("API Key is missing. Returning mock data.");
    return {
      suggestedRole: UserRole.UNSPECIFIED,
      summary: "API Key missing. Local analysis only.",
      riskAssessment: "Unknown",
      extractedEntities: []
    };
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Analyze the following user input for the LinkZ Gresham Protocol Intake. 
      The user is applying to join a Community Land Trust driven by AI equity.
      
      User Input: "${inputText}"`,
      config: {
        responseMimeType: "application/json",
        responseSchema: analysisSchema,
        systemInstruction: "You are the Intake Officer for the Gresham Protocol. You analyze unstructured text to categorize applicants."
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    
    return JSON.parse(text) as SmartAnalysisResult;

  } catch (error) {
    console.error("Gemini analysis failed:", error);
    return {
      suggestedRole: UserRole.UNSPECIFIED,
      summary: "Analysis failed due to error.",
      riskAssessment: "Error",
      extractedEntities: []
    };
  }
};
