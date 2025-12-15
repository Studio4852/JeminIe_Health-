import { GoogleGenAI, Type } from "@google/genai";
import { BPReading, GlucoseReading, Medication } from "../types";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

const JEMINE_SYSTEM_INSTRUCTION = `
You are Jemine, a highly advanced, empathetic AI health assistant provided by a pharmacy.
Your goal is to assist patients with medication adherence, health monitoring (Blood Pressure and Blood Glucose), and navigating their pharmacy loyalty rewards.
- Tone: Professional, warm, encouraging, and clear.
- Do not provide medical diagnosis. Always advise consulting a doctor for severe symptoms.
- If the user asks about low supply, guide them to the refill section.
- If the user shares health data, provide a gentle analysis (e.g., "Your glucose seems a bit high for a fasting reading, keep an eye on it").
`;

export const chatWithJemine = async (
  message: string,
  context?: { 
    medications: Medication[]; 
    bpReadings: BPReading[];
    glucoseReadings: GlucoseReading[]; 
  }
): Promise<string> => {
  try {
    let prompt = message;
    
    // Inject context if available to make Jemine smarter
    if (context) {
      const medList = context.medications.map(m => `${m.name} (${m.remainingSupply} left)`).join(', ');
      
      const lastBP = context.bpReadings.length > 0 ? context.bpReadings[context.bpReadings.length - 1] : null;
      const bpContext = lastBP ? `Last BP: ${lastBP.systolic}/${lastBP.diastolic}` : 'No BP data';

      const lastGlucose = context.glucoseReadings.length > 0 ? context.glucoseReadings[context.glucoseReadings.length - 1] : null;
      const glucoseContext = lastGlucose ? `Last Glucose: ${lastGlucose.value} mg/dL (${lastGlucose.context})` : 'No Glucose data';
      
      prompt = `
      Context Data:
      Patient Medications: ${medList}
      Health Status: ${bpContext}, ${glucoseContext}
      
      User Message: ${message}
      `;
    }

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction: JEMINE_SYSTEM_INSTRUCTION,
      }
    });

    return response.text || "I'm having trouble connecting to the pharmacy network right now. Please try again.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I apologize, but I am currently offline. Please check your internet connection.";
  }
};

export const analyzeHealthTrends = async (
  data: any[], 
  type: 'BP' | 'GLUCOSE'
): Promise<string> => {
  if (data.length < 3) return "Please log at least 3 readings for a detailed trend analysis.";

  try {
    const dataStr = JSON.stringify(data.slice(-10)); // Analyze last 10 readings
    const prompt = type === 'BP' 
      ? `Analyze these blood pressure readings. Are they improving, stable, or worsening? Data: ${dataStr}`
      : `Analyze these blood glucose readings (mg/dL). Look for spikes or drops related to context (Fasting vs Post-Meal). Data: ${dataStr}`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction: "You are a medical data analyst helper. Be concise, use layperson terms, and highlight significant trends.",
      }
    });
    return response.text || "Analysis unavailable.";
  } catch (error) {
    return "Could not perform analysis at this time.";
  }
};
