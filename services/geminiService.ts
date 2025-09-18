import { GoogleGenAI } from "@google/genai";
import type { Alert, SensorData } from "../types";

// Assume process.env.API_KEY is set in the environment
const apiKey = process.env.API_KEY;
if (!apiKey) {
    console.error("API_KEY environment variable not set.");
}
const ai = new GoogleGenAI({ apiKey: apiKey || "" });

export const getAIRecommendation = async (alert: Alert, currentData: SensorData): Promise<string> => {
    if (!apiKey) {
        return "Error: Gemini API key is not configured. Please set the API_KEY environment variable.";
    }

    const prompt = `
    You are an expert AI assistant for pharmaceutical cold chain logistics.
    A critical alert has been triggered for a vaccine transportation container.

    **Alert Details:**
    - Type: ${alert.level.toUpperCase()}
    - Message: "${alert.message}"
    - Timestamp: ${alert.timestamp}

    **Current Container Conditions:**
    - Temperature: ${currentData.temperature.toFixed(2)}°C (Safe Range: 2°C to 8°C)
    - Humidity: ${currentData.humidity.toFixed(2)}%
    - Shock Level: ${currentData.shock.toFixed(2)}g

    Based on this data, provide a concise, actionable, step-by-step recommendation for the logistics manager. The tone should be urgent but calm and professional. The goal is to mitigate risk and save the vaccine batch. Structure your response in clear, numbered steps. Do not use markdown formatting like bold or headers.
    `;

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                temperature: 0.5,
                topP: 0.95,
                topK: 64,
                maxOutputTokens: 250,
                // Fix: Added thinkingConfig when using maxOutputTokens with the gemini-2.5-flash model
                // to reserve tokens for the output and prevent an empty response.
                thinkingConfig: { thinkingBudget: 100 },
            }
        });
        
        return response.text;
    } catch (error) {
        console.error("Error calling Gemini API:", error);
        return "An error occurred while fetching the AI recommendation. Please check the network connection and API configuration.";
    }
};
