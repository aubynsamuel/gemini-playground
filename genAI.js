import { GoogleGenAI } from "@google/genai";
import dotenv from 'dotenv';

dotenv.config();

const apiKey = process.env.API_KEY;
const ai = new GoogleGenAI({ apiKey: apiKey });

async function main() {
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash-lite",
            contents: "Explain how AI works in a few words",
        });
        console.log(response.text);
    } catch (error) {
        console.error("Error generating content:", error);
    }
}

await main();