
import { GoogleGenAI, Type } from "@google/genai";
import type { Sentiment, SentimentAnalysis, UpgradeOffer } from "../types";

const API_KEY = "AIzaSyAf6a00_m7aO0iWarM_lG7RYy-pKtqlty4";

if (!API_KEY) {
  console.warn("Gemini API key not found. AI features will be disabled.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

const sentimentSchema = {
  type: Type.OBJECT,
  properties: {
    sentiment: {
      type: Type.STRING,
      enum: ["positive", "neutral", "negative"],
      description: "The overall sentiment of the feedback."
    },
    score: {
      type: Type.NUMBER,
      description: "A score from -1 (very negative) to 1 (very positive)."
    },
    reason: {
      type: Type.STRING,
      description: "A brief explanation for the sentiment classification."
    }
  },
  required: ["sentiment", "score", "reason"]
};

const opportunitiesSchema = {
    type: Type.OBJECT,
    properties: {
        opportunities: {
            type: Type.ARRAY,
            description: "A list of potential solar energy system upgrade opportunities based on the client's feedback. Examples: 'Battery Storage', 'EV Charger', 'Panel Upgrade'. Should be an empty array if no opportunities are apparent.",
            items: {
                type: Type.STRING
            }
        }
    },
    required: ["opportunities"]
};

export const analyzeSentimentAndOpportunities = async (feedback: string): Promise<{ sentiment: SentimentAnalysis; opportunities: string[] }> => {
  const model = "gemini-2.5-flash";
  
  const prompt = `Analyze the following customer feedback for a solar panel installation company. Determine the sentiment (positive, neutral, or negative), provide a score from -1 to 1, and give a brief reason. Also, identify potential upgrade opportunities mentioned or implied in the feedback.

  Feedback: "${feedback}"`;

  const response = await ai.models.generateContent({
    model,
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
          type: Type.OBJECT,
          properties: {
              sentiment: sentimentSchema,
              opportunities: opportunitiesSchema.properties.opportunities
          },
          required: ["sentiment", "opportunities"]
      }
    },
  });

  const jsonText = response.text.trim();
  const result = JSON.parse(jsonText);

  return {
    sentiment: result.sentiment as SentimentAnalysis,
    opportunities: result.opportunities as string[]
  };
};

export const generatePersonalizedImage = async (sentiment: Sentiment, feedback: string): Promise<string> => {
  const model = 'imagen-4.0-generate-001';
  let prompt: string;

  switch (sentiment) {
    case 'positive':
      prompt = `A beautiful, sunny digital illustration of a modern house with solar panels, celebrating a happy customer. The style should be warm, inviting, and slightly artistic. Based on the feedback: "${feedback}"`;
      break;
    case 'negative':
      prompt = `A reassuring and professional digital illustration showing a friendly solar technician helping a customer. The tone should be apologetic and helpful. A calming, supportive image. Based on the feedback: "${feedback}"`;
      break;
    default:
      prompt = `A clean, professional digital illustration of a solar panel system on a home. Neutral, informative, and modern. Based on the feedback: "${feedback}"`;
  }
  
  const response = await ai.models.generateImages({
    model,
    prompt,
    config: {
      numberOfImages: 1,
      aspectRatio: '16:9',
      outputMimeType: 'image/jpeg'
    }
  });

  const base64ImageBytes: string = response.generatedImages[0].image.imageBytes;
  return `data:image/jpeg;base64,${base64ImageBytes}`;
};

export const generateUpgradeOffer = async (opportunities: string[], feedback: string): Promise<UpgradeOffer> => {
  const textModel = 'gemini-2.5-flash';
  const imageModel = 'imagen-4.0-generate-001';

  // Generate offer text
  const textPrompt = `Draft a friendly, customized upgrade offer for a solar panel customer based on their previous feedback and identified opportunities.
  The offer should be compelling but not pushy.
  
  Customer Feedback: "${feedback}"
  Identified Opportunities: ${opportunities.join(', ')}
  
  Return a JSON object with 'title' and 'description' for the offer. The title should be catchy. The description should be a few sentences long.`;
  
  const textResponse = await ai.models.generateContent({
      model: textModel,
      contents: textPrompt,
      config: {
          responseMimeType: "application/json",
          responseSchema: {
              type: Type.OBJECT,
              properties: {
                  title: { type: Type.STRING },
                  description: { type: Type.STRING }
              },
              required: ["title", "description"]
          }
      }
  });
  
  const offerTextData = JSON.parse(textResponse.text.trim());

  // Generate offer image
  const imagePrompt = `Create a visually appealing, high-quality marketing image for a solar energy upgrade. The image should feature: ${opportunities.join(', ')}. It should look futuristic, clean, and desirable.`;

  const imageResponse = await ai.models.generateImages({
      model: imageModel,
      prompt: imagePrompt,
      config: {
          numberOfImages: 1,
          aspectRatio: '16:9',
          outputMimeType: 'image/jpeg'
      }
  });

  const base64ImageBytes: string = imageResponse.generatedImages[0].image.imageBytes;
  const imageUrl = `data:image/jpeg;base64,${base64ImageBytes}`;

  return {
    title: offerTextData.title,
    description: offerTextData.description,
    imageUrl: imageUrl
  };
};
