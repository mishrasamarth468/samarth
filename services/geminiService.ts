
import { GoogleGenAI, Type } from "@google/genai";
import type { AnalysisResult, TransactionDetails } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  // This is a placeholder for environments where the key is not set.
  // In a real scenario, the app should handle this gracefully.
  console.warn("API_KEY environment variable not set. Using a mock service.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const responseSchema = {
  type: Type.OBJECT,
  properties: {
    riskScore: {
      type: Type.INTEGER,
      description: "A score from 0 to 100 representing the fraud risk. 0 is no risk, 100 is definite fraud."
    },
    summary: {
      type: Type.STRING,
      description: "A brief, one or two-sentence summary of the analysis findings."
    },
    flags: {
      type: Type.ARRAY,
      description: "A list of specific red flags or anomalies identified.",
      items: {
        type: Type.OBJECT,
        properties: {
          type: {
            type: Type.STRING,
            description: "The category of the flag. Examples: 'Price Anomaly', 'Vendor Risk', 'Document Mismatch', 'Unusual Pattern'."
          },
          description: {
            type: Type.STRING,
            description: "A detailed description of the specific flag."
          }
        },
        required: ["type", "description"]
      }
    },
    recommendation: {
      type: Type.STRING,
      description: "A clear recommendation. Must be one of: 'Approve', 'Manual Review Required', or 'Reject'."
    }
  },
  required: ["riskScore", "summary", "flags", "recommendation"]
};

const createPrompt = (details: TransactionDetails): string => `
  You are an expert AI system named TradeSecure AI, specializing in detecting under-invoicing and over-invoicing fraud in international trade finance.
  Your task is to analyze the following transaction details and identify any potential anomalies or red flags.

  **Analytical Framework:**
  1.  **Price Benchmarking:** Compare the item's price against typical market values. Is it significantly inflated (over-invoicing) or deflated (under-invoicing)?
  2.  **Vendor Risk Assessment:** Does the vendor name or any details in the document text seem suspicious? Consider new or unverified vendors as higher risk.
  3.  **Pattern Recognition:** Does this transaction deviate from normal patterns (e.g., unusual quantities, descriptions, or timings)?
  4.  **NLP Analysis:** Scrutinize the item description and any additional document text for inconsistencies, vagueness, or suspicious language.

  **Transaction Details to Analyze:**
  - **Vendor:** ${details.vendor}
  - **Item Description:** ${details.itemDescription}
  - **Quantity:** ${details.quantity}
  - **Price per Item:** $${details.pricePerItem}
  - **Total Value:** $${(parseFloat(details.quantity) * parseFloat(details.pricePerItem)).toFixed(2)}
  ${details.documentText ? `- **Additional Document Text:** \`\`\`${details.documentText}\`\`\`` : ''}

  Based on your analysis, provide a structured JSON response. Assess the risk score, summarize your findings, list specific flags, and give a final recommendation.
`;

export const analyzeInvoice = async (details: TransactionDetails): Promise<AnalysisResult> => {
  if (!API_KEY) {
    // Mock response for development/demo without an API key
    return new Promise(resolve => setTimeout(() => {
        const mockScore = Math.floor(Math.random() * 100);
        let mockRecommendation: 'Approve' | 'Manual Review Required' | 'Reject' = 'Approve';
        if (mockScore > 75) {
            mockRecommendation = 'Reject';
        } else if (mockScore > 40) {
            mockRecommendation = 'Manual Review Required';
        }

        resolve({
            riskScore: mockScore,
            summary: "This is a mock analysis. The price appears slightly elevated compared to market averages for this commodity type.",
            flags: [
                { type: 'Price Anomaly', description: 'Item price is 15% above the established market benchmark for Q3.' },
                { type: 'Vendor Risk', description: 'Vendor has been flagged for two late shipments in the past quarter.' }
            ],
            recommendation: mockRecommendation,
        });
    }, 2500));
  }

  try {
    const prompt = createPrompt(details);
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        temperature: 0.2,
      },
    });

    const jsonText = response.text.trim();
    const result = JSON.parse(jsonText);
    
    // Validate the parsed object has the expected shape
    if (result && typeof result.riskScore === 'number') {
        return result as AnalysisResult;
    } else {
        throw new Error("Invalid JSON structure received from API.");
    }

  } catch (error) {
    console.error("Error analyzing invoice with Gemini API:", error);
    throw new Error("Failed to analyze transaction. Please try again.");
  }
};
