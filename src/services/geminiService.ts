import { GoogleGenAI, Type, Modality } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export const getMobilityInsights = async (location: string, context: string, isMonsoon: boolean) => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Analyze the transportation and mobility situation in ${location}. 
    Context: ${context}
    ${isMonsoon ? "IMPORTANT: It is currently monsoon season. Focus heavily on waterlogging, flash floods, boat service disruptions, and KSRTC/Metro delays due to heavy rain." : ""}
    Include information about nearby petrol stations, EV charging centers, popular local food spots (e.g., authentic Kerala cuisine), and must-visit tourist attractions if relevant to the current mobility context.
    Provide:
    1. Current traffic prediction/trends.
    2. Suggested smart route optimizations.
    3. Public transport efficiency tips.
    4. Road safety alerts.
    5. Nearby services (fuel, ev, food, tourist).
    
    Format the response in a structured JSON format.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          trafficPrediction: { type: Type.STRING },
          routeOptimizations: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          },
          publicTransportTips: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          },
          safetyAlerts: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          },
          nearbyServices: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                type: { type: Type.STRING, description: "fuel, ev, food, or tourist" },
                address: { type: Type.STRING },
                rating: { type: Type.STRING },
                description: { type: Type.STRING, description: "Short description of the spot" }
              },
              required: ["name", "type", "address"]
            }
          },
          summary: { type: Type.STRING }
        },
        required: ["trafficPrediction", "routeOptimizations", "publicTransportTips", "safetyAlerts", "summary"]
      }
    }
  });

  return JSON.parse(response.text);
};

export const getVoiceAssistantResponse = async (text: string) => {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash-preview-tts",
    contents: [{ parts: [{ text: `Speak this mobility update for Kerala in a helpful, professional tone: ${text}` }] }],
    config: {
      responseModalities: [Modality.AUDIO],
      speechConfig: {
        voiceConfig: {
          prebuiltVoiceConfig: { voiceName: 'Kore' },
        },
      },
    },
  });

  return response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
};

export const getRoutePlanning = async (start: string, end: string, preferences: string, mode: string = 'driving') => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Plan an intelligent route from ${start} to ${end} in Kerala. 
    Transport Mode: ${mode}
    Preferences: ${preferences}
    Consider traffic congestion, public transport options (KSRTC, Kochi Metro), road safety, and potential flooding zones.
    If "Avoid Flooded Roads" is requested, strictly avoid low-lying areas known for waterlogging in Kerala (e.g., parts of Kochi like MG Road, KSRTC stand area during rains).
    If "Women Safety Mode" is requested, prioritize well-lit main roads, populated areas, and avoid isolated shortcuts or dark alleys, especially during night hours.
    If "Pedestrian/Crowd Detection" is requested, highlight school zones, busy markets, and suggest routes with better pedestrian infrastructure or warn about high footfall areas.
    If "Find Fuel/EV" is requested, suggest routes that pass near reputable petrol stations or EV charging hubs.
    
    Provide the response in JSON format with:
    1. "estimatedTime": A string representing the predicted travel time (e.g., "45-55 mins").
    2. "routeDetails": A detailed step-by-step recommendation in Markdown.
    3. "primaryMode": The main mode of transport (e.g., "Metro + Bus").`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          estimatedTime: { type: Type.STRING },
          routeDetails: { type: Type.STRING },
          primaryMode: { type: Type.STRING }
        },
        required: ["estimatedTime", "routeDetails", "primaryMode"]
      }
    }
  });

  return JSON.parse(response.text);
};
